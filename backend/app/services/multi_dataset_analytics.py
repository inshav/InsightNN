
import pandas as pd

from app.services.analytics import (
    compute_business_analytics,
    detect_columns,
)


# Identifiers that can connect business datasets.
RELATIONSHIP_KEYS = [
    "order_id",
    "customer_id",
    "shipment_id",
    "agent_id",
    "route_id",
    "warehouse_id",
]


# Fields used to construct consolidated sales analytics.
SALES_FIELDS = [
    "revenue",
    "order_id",
    "customer_id",
    "order_date",
    "delivery_type",
    "payment_mode",
    "route_id",
    "warehouse_id",
]


def normalize_dataset(df):
    """Convert recognized columns into a common internal schema."""

    mapping, _ = detect_columns(df)

    normalized = pd.DataFrame(index=df.index)

    for canonical_name in SALES_FIELDS:
        original_name = mapping.get(canonical_name)

        if original_name is not None:
            normalized[canonical_name] = df[original_name]

    return normalized, mapping


def detect_relationships(datasets):
    """Find possible relationships using shared identifiers."""

    relationships = []

    for first_index in range(len(datasets)):
        for second_index in range(first_index + 1, len(datasets)):

            first = datasets[first_index]
            second = datasets[second_index]

            first_mapping = first["mapping"]
            second_mapping = second["mapping"]

            for key in RELATIONSHIP_KEYS:

                if key not in first_mapping or key not in second_mapping:
                    continue

                first_values = set(
                    first["data"][first_mapping[key]]
                    .dropna()
                    .astype(str)
                    .str.strip()
                )

                second_values = set(
                    second["data"][second_mapping[key]]
                    .dropna()
                    .astype(str)
                    .str.strip()
                )

                if not first_values or not second_values:
                    continue

                matched_values = first_values.intersection(
                    second_values
                )

                if not matched_values:
                    continue

                smaller_dataset_size = min(
                    len(first_values),
                    len(second_values)
                )

                match_percentage = round(
                    len(matched_values) /
                    smaller_dataset_size * 100,
                    2
                )

                relationships.append({
                    "dataset_1": first["dataset_id"],
                    "dataset_2": second["dataset_id"],
                    "common_field": key,
                    "matching_values": len(matched_values),
                    "match_percentage": match_percentage,
                })

    return relationships


def combine_sales_datasets(datasets):
    """Combine compatible sales datasets into consolidated analytics."""

    sales_frames = []

    for dataset in datasets:

        if dataset["analytics"]["dataset_type"] != "sales":
            continue

        normalized, _ = normalize_dataset(dataset["data"])

        if "revenue" not in normalized.columns:
            continue

        sales_frames.append(normalized)

    if not sales_frames:
        return {
            "total_revenue": None,
            "total_orders": None,
            "total_customers": None,
            "average_order_value": None,
            "monthly_revenue": [],
            "sales_dataset_count": 0,
            "warnings": [
                "No compatible sales datasets were detected."
            ],
        }

    combined_data = pd.concat(
        sales_frames,
        ignore_index=True
    )

    warnings = []

    # Remove repeated order records when an order identifier exists.
    # This assumes one row represents one complete order.
    if "order_id" in combined_data.columns:

        valid_order_ids = combined_data["order_id"].notna()

        duplicate_mask = (
            combined_data.loc[valid_order_ids, "order_id"]
            .duplicated(keep="first")
        )

        duplicate_indices = duplicate_mask[
            duplicate_mask
        ].index

        if len(duplicate_indices) > 0:
            warnings.append(
                f"{len(duplicate_indices)} repeated order records "
                "were excluded using order identifiers. "
                "Verify that each row represents one complete order."
            )

            combined_data = combined_data.drop(
                index=duplicate_indices
            )

    combined_analytics = compute_business_analytics(
        combined_data
    )

    combined_analytics["sales_dataset_count"] = len(
        sales_frames
    )

    combined_analytics["warnings"] = warnings

    return combined_analytics


def compute_multi_dataset_analytics(dataset_inputs):
    """
    Analyse multiple uploaded DataFrames.

    Each input must contain:
    {
        "filename": "example.xlsx",
        "data": pandas_dataframe
    }
    """

    if not dataset_inputs:
        raise ValueError("At least one dataset is required.")

    processed_datasets = []

    for index, item in enumerate(dataset_inputs, start=1):

        filename = item.get("filename", f"Dataset {index}")
        df = item.get("data")

        if not isinstance(df, pd.DataFrame):
            raise TypeError(
                f"Dataset {filename} must contain a Pandas DataFrame."
            )

        mapping, _ = detect_columns(df)

        analytics = compute_business_analytics(df)

        processed_datasets.append({
            "dataset_id": f"dataset_{index}",
            "filename": filename,
            "data": df,
            "mapping": mapping,
            "analytics": analytics,
        })

    # Individual analytics for every uploaded dataset.
    individual_results = [
        {
            "dataset_id": dataset["dataset_id"],
            "filename": dataset["filename"],
            "analytics": dataset["analytics"],
        }
        for dataset in processed_datasets
    ]

    # Detect common identifiers across datasets.
    relationships = detect_relationships(
        processed_datasets
    )

    # Calculate consolidated sales analytics.
    combined_analytics = combine_sales_datasets(
        processed_datasets
    )

    return {
        "dataset_count": len(processed_datasets),
        "datasets": individual_results,
        "relationships": relationships,
        "combined_analytics": combined_analytics,
    }
