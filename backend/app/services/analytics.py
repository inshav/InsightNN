
import re
import pandas as pd


# Different column names that can represent the same business concept.
COLUMN_ALIASES = {
    "revenue": [
        "revenue",
        "sales_amount",
        "total_sales",
        "order_amount",
        "total_price",
        "transaction_amount",
        "purchase_amount",
        "net_sales",
        "amount_paid",
        "sales_value",
    ],
    "order_id": [
        "order_id",
        "order_number",
        "transaction_id",
        "invoice_id",
        "sale_id",
        "purchase_id",
    ],
    "customer_id": [
        "customer_id",
        "client_id",
        "buyer_id",
        "customer_number",
        "client_number",
    ],
    "order_date": [
        "order_date",
        "date",
        "transaction_date",
        "purchase_date",
        "sales_date",
        "invoice_date",
    ],
    "delivery_type": [
        "delivery_type",
        "shipping_type",
        "shipment_type",
        "delivery_method",
    ],
    "payment_mode": [
        "payment_mode",
        "payment_method",
        "payment_type",
        "payment_channel",
    ],
    "route_id": [
        "route_id",
        "route_number",
        "route_code",
    ],
    "warehouse_id": [
        "warehouse_id",
        "warehouse_code",
        "warehouse_number",
    ],
    "shipment_id": [
        "shipment_id",
        "shipment_number",
        "tracking_id",
        "tracking_number",
    ],
    "agent_id": [
        "agent_id",
        "employee_id",
        "delivery_agent_id",
        "worker_id",
    ],
    "delivery_status": [
        "delivery_status",
        "shipment_status",
        "order_status",
        "status",
    ],
    "delay_hours": [
        "delay_hours",
        "delivery_delay",
        "delay_duration",
    ],
    "agent_rating": [
        "avg_rating",
        "agent_rating",
        "employee_rating",
        "rating",
    ],
    "experience_years": [
        "experience_years",
        "years_of_experience",
        "work_experience",
    ],
    "distance_km": [
        "distance_km",
        "distance",
        "route_distance",
        "distance_in_km",
    ],
    "transit_time_hours": [
        "avg_transit_time_hours",
        "transit_time_hours",
        "delivery_time_hours",
    ],
    "capacity_per_day": [
        "capacity_per_day",
        "daily_capacity",
        "warehouse_capacity",
    ],
    "source_city": [
        "source_city",
        "origin_city",
        "from_city",
    ],
    "destination_city": [
        "destination_city",
        "destination",
        "to_city",
    ],
    "agent_name": [
        "agent_name",
        "employee_name",
        "worker_name",
    ],
    "quantity": [
        "quantity",
        "units_sold",
        "item_quantity",
        "units",
    ],
    "product_id": [
        "product_id",
        "item_id",
        "sku",
    ],
}


def normalize_column_name(name):
    """Normalize a column name for comparison."""

    return re.sub(
        r"[^a-z0-9]",
        "",
        str(name).strip().lower()
    )


def detect_columns(df):
    """
    Identify known business concepts without depending
    on the uploaded filename or exact column formatting.
    """

    alias_lookup = {}

    for canonical_name, aliases in COLUMN_ALIASES.items():
        for alias in aliases:
            alias_lookup[normalize_column_name(alias)] = (
                canonical_name
            )

    column_mapping = {}
    unrecognized_columns = []

    for original_column in df.columns:
        normalized_name = normalize_column_name(
            original_column
        )

        canonical_name = alias_lookup.get(normalized_name)

        if canonical_name:
            # Keep the first matching source column.
            if canonical_name not in column_mapping:
                column_mapping[canonical_name] = original_column
        else:
            unrecognized_columns.append(str(original_column))

    return column_mapping, unrecognized_columns


def classify_dataset(column_mapping):
    """Estimate the business category of a dataset."""

    fields = set(column_mapping.keys())

    categories = {
        "sales": {
            "revenue",
            "order_id",
            "customer_id",
            "order_date",
        },
        "shipments": {
            "shipment_id",
            "delivery_status",
            "delay_hours",
        },
        "delivery_agents": {
            "agent_id",
            "agent_name",
            "agent_rating",
        },
        "routes": {
            "route_id",
            "source_city",
            "destination_city",
            "distance_km",
        },
        "warehouses": {
            "warehouse_id",
            "capacity_per_day",
        },
        "customers": {
            "customer_id",
        },
        "products": {
            "product_id",
            "quantity",
        },
    }

    scores = {
        category: len(fields.intersection(signals))
        for category, signals in categories.items()
    }

    best_category = max(scores, key=scores.get)

    if scores[best_category] == 0:
        return "general"

    # Require more than one matching signal where possible.
    if scores[best_category] < 2 and best_category not in {
        "customers"
    }:
        return "general"

    return best_category


def compute_business_analytics(df: pd.DataFrame):
    """
    Profile a dataset and calculate all business metrics
    supported by its detected columns.
    """

    if not isinstance(df, pd.DataFrame):
        raise TypeError("Input must be a Pandas DataFrame.")

    column_mapping, unrecognized_columns = detect_columns(df)

    result = {
        "dataset_type": classify_dataset(column_mapping),
        "row_count": int(len(df)),
        "column_count": int(len(df.columns)),
        "column_mapping": {
            key: str(value)
            for key, value in column_mapping.items()
        },
        "detected_columns": list(column_mapping.keys()),
        "unrecognized_columns": unrecognized_columns,

        "total_revenue": None,
        "total_orders": None,
        "total_customers": None,
        "average_order_value": None,

        "monthly_revenue": [],
        "revenue_by_delivery_type": {},
        "revenue_by_payment_mode": {},
        "top_routes": [],
        "top_warehouses": [],

        "shipment_count": None,
        "delayed_shipments": None,
        "average_delay_hours": None,
        "average_agent_rating": None,

        "missing_columns": [],
    }

    # Work on a copy so the original DataFrame is unchanged.
    data = df.copy()

    def get_column(canonical_name):
        original_name = column_mapping.get(canonical_name)

        if original_name is None:
            return None

        return data[original_name]

    # ---------------------------------
    # Sales and revenue analytics
    # ---------------------------------

    revenue_column = get_column("revenue")

    if revenue_column is not None:
        revenue = pd.to_numeric(
            revenue_column,
            errors="coerce"
        )

        valid_revenue = revenue.dropna()

        if not valid_revenue.empty:
            result["total_revenue"] = round(
                float(valid_revenue.sum()), 2
            )

        order_id = get_column("order_id")

        if order_id is not None:
            valid_orders = order_id.dropna()
            result["total_orders"] = int(
                valid_orders.nunique()
            )

            if result["total_orders"] > 0:
                result["average_order_value"] = round(
                    float(valid_revenue.sum()) /
                    result["total_orders"],
                    2
                )

        # Revenue by delivery type
        delivery_type = get_column("delivery_type")

        if delivery_type is not None:
            grouped_data = pd.DataFrame({
                "category": delivery_type,
                "revenue": revenue,
            }).dropna()

            result["revenue_by_delivery_type"] = {
                str(key): round(float(value), 2)
                for key, value in (
                    grouped_data.groupby("category")["revenue"]
                    .sum()
                ).items()
            }

        # Revenue by payment mode
        payment_mode = get_column("payment_mode")

        if payment_mode is not None:
            grouped_data = pd.DataFrame({
                "category": payment_mode,
                "revenue": revenue,
            }).dropna()

            result["revenue_by_payment_mode"] = {
                str(key): round(float(value), 2)
                for key, value in (
                    grouped_data.groupby("category")["revenue"]
                    .sum()
                ).items()
            }

        # Revenue by route
        route_id = get_column("route_id")

        if route_id is not None:
            grouped_data = pd.DataFrame({
                "category": route_id,
                "revenue": revenue,
            }).dropna()

            routes = (
                grouped_data.groupby("category")["revenue"]
                .sum()
                .sort_values(ascending=False)
                .head(5)
            )

            result["top_routes"] = [
                {
                    "name": str(name),
                    "revenue": round(float(value), 2),
                }
                for name, value in routes.items()
            ]

        # Revenue by warehouse
        warehouse_id = get_column("warehouse_id")

        if warehouse_id is not None:
            grouped_data = pd.DataFrame({
                "category": warehouse_id,
                "revenue": revenue,
            }).dropna()

            warehouses = (
                grouped_data.groupby("category")["revenue"]
                .sum()
                .sort_values(ascending=False)
                .head(5)
            )

            result["top_warehouses"] = [
                {
                    "name": str(name),
                    "revenue": round(float(value), 2),
                }
                for name, value in warehouses.items()
            ]

        # Monthly revenue
        order_date = get_column("order_date")

        if order_date is not None:
            dates = pd.to_datetime(
                order_date,
                errors="coerce"
            )

            monthly_data = pd.DataFrame({
                "month": dates.dt.strftime("%Y-%m"),
                "revenue": revenue,
            }).dropna(subset=["month", "revenue"])

            monthly = (
                monthly_data.groupby("month")["revenue"]
                .sum()
                .sort_index()
            )

            result["monthly_revenue"] = [
                {
                    "month": str(month),
                    "revenue": round(float(value), 2),
                }
                for month, value in monthly.items()
            ]

    # ---------------------------------
    # Customer analytics
    # ---------------------------------

    customer_id = get_column("customer_id")

    if customer_id is not None:
        result["total_customers"] = int(
            customer_id.dropna().nunique()
        )

    # ---------------------------------
    # Shipment analytics
    # ---------------------------------

    shipment_id = get_column("shipment_id")

    if shipment_id is not None:
        result["shipment_count"] = int(
            shipment_id.dropna().nunique()
        )

    delivery_status = get_column("delivery_status")

    if delivery_status is not None:
        status = delivery_status.astype(str).str.strip().str.lower()

        delayed_mask = status.str.contains(
            r"delay|late",
            regex=True,
            na=False
        )

        result["delayed_shipments"] = int(
            delayed_mask.sum()
        )

    delay_hours = get_column("delay_hours")

    if delay_hours is not None:
        delays = pd.to_numeric(
            delay_hours,
            errors="coerce"
        ).dropna()

        if not delays.empty:
            result["average_delay_hours"] = round(
                float(delays.mean()), 2
            )

    # ---------------------------------
    # Agent analytics
    # ---------------------------------

    agent_rating = get_column("agent_rating")

    if agent_rating is not None:
        ratings = pd.to_numeric(
            agent_rating,
            errors="coerce"
        ).dropna()

        if not ratings.empty:
            result["average_agent_rating"] = round(
                float(ratings.mean()), 2
            )

    # ---------------------------------
    # Missing business concepts
    # ---------------------------------

    required_fields = [
        "revenue",
        "order_id",
        "customer_id",
        "order_date",
    ]

    result["missing_columns"] = [
        field
        for field in required_fields
        if field not in column_mapping
    ]

    return result
