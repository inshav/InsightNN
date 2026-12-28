
from pathlib import Path
import io

import pandas as pd
from pypdf import PdfReader

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException,
)

from app.services.analytics import compute_business_analytics
from app.services.multi_dataset_analytics import (
    compute_multi_dataset_analytics,
)


router = APIRouter(
    prefix="/api/upload",
    tags=["File Upload"]
)

MAX_FILE_SIZE = 10 * 1024 * 1024
MAX_BATCH_FILES = 10

ALLOWED_EXTENSIONS = {".csv", ".xlsx", ".pdf"}


async def process_uploaded_file(file: UploadFile):
    """Validate and process one uploaded file."""

    extension = Path(file.filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Unsupported file type: {extension}. "
                "Only CSV, XLSX and PDF files are supported."
            )
        )

    try:
        content = await file.read(MAX_FILE_SIZE + 1)

        if not content:
            raise HTTPException(
                status_code=400,
                detail=f"{file.filename} is empty."
            )

        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail=f"{file.filename} exceeds the 10 MB limit."
            )

        # PDF processing
        if extension == ".pdf":

            reader = PdfReader(
                io.BytesIO(content),
                strict=False
            )

            if reader.is_encrypted:
                raise HTTPException(
                    status_code=400,
                    detail=(
                        f"{file.filename} is password-protected."
                    )
                )

            pages = len(reader.pages)

            extracted_text = "\n".join(
                page.extract_text() or ""
                for page in reader.pages
            )

            return {
                "filename": file.filename,
                "file_type": "PDF",
                "file_size": len(content),
                "pages": pages,
                "extracted_text": extracted_text[:10000],
                "message": (
                    "PDF processed successfully."
                    if extracted_text.strip()
                    else (
                        "PDF uploaded, but no readable text was found. "
                        "OCR may be required."
                    )
                )
            }, None

        # CSV processing
        if extension == ".csv":
            df = pd.read_csv(io.BytesIO(content))

        # Excel processing
        else:
            df = pd.read_excel(
                io.BytesIO(content),
                engine="openpyxl"
            )

        # Individual analytics
        analytics = compute_business_analytics(df.copy())

        preview = (
            df.head(10)
            .fillna("")
            .to_dict(orient="records")
        )

        response = {
            "filename": file.filename,
            "file_type": extension[1:].upper(),
            "file_size": len(content),
            "rows": len(df),
            "columns": len(df.columns),
            "column_names": df.columns.tolist(),
            "preview": preview,
            "analytics": analytics,
            "message": "File processed successfully."
        }

        return response, df

    finally:
        await file.close()


# ---------------------------------------
# Single-file upload (backward compatible)
# ---------------------------------------

@router.post("/")
async def upload_file(file: UploadFile = File(...)):

    try:
        response, _ = await process_uploaded_file(file)
        return response

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Unable to process file: {str(error)}"
        )


# ---------------------------------------
# Multiple-file batch upload
# ---------------------------------------

@router.post("/batch/")
async def upload_multiple_files(
    files: list[UploadFile] = File(...)
):

    if not files:
        raise HTTPException(
            status_code=400,
            detail="Please select at least one file."
        )

    if len(files) > MAX_BATCH_FILES:
        raise HTTPException(
            status_code=400,
            detail=f"You can upload a maximum of {MAX_BATCH_FILES} files."
        )

    processed_files = []
    dataset_inputs = []

    try:
        for file in files:

            response, df = await process_uploaded_file(file)

            processed_files.append(response)

            # Only tabular files participate in analytics.
            if df is not None:
                dataset_inputs.append({
                    "filename": file.filename,
                    "data": df,
                })

        # Analyse all tabular datasets together.
        if dataset_inputs:
            multi_analytics = compute_multi_dataset_analytics(
                dataset_inputs
            )

            combined_analytics = (
                multi_analytics["combined_analytics"]
            )

        else:
            multi_analytics = {
                "dataset_count": 0,
                "datasets": [],
                "relationships": [],
                "combined_analytics": {},
            }

            combined_analytics = {}

        return {
            "file_count": len(processed_files),
            "files": processed_files,
            "analytics": combined_analytics,
            "multi_dataset_analytics": multi_analytics,
            "message": (
                "All files uploaded and analysed successfully."
            )
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Unable to process uploaded files: {str(error)}"
        )
