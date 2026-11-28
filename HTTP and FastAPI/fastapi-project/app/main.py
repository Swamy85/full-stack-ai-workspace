from fastapi import FastAPI

app = FastAPI()

# Declaring a path parameter 'item_id'
@app.get("/items/{item_id}")
def read_item(item_id: int):
    # FastAPI automatically converts 'item_id' to an int and validates it
    return {"item_id": item_id, "type": type(item_id).__name__}

# 'skip' and 'limit' are query parameters
@app.get("/items/")
def read_items(skip: int = 0, limit: int = 10):
    return {"skip": skip, "limit": limit}

from typing import Optional

@app.get("/products/")
def search_products(
    category: str,                       # Required query parameter (no default)
    search: str | None = None,           # Optional query parameter (defaults to None)
    max_price: Optional[float] = None    # Optional query parameter (Alternative typing syntax)
):
    return {"category": category, "search": search, "max_price": max_price}


@app.get("/users/{user_id}/orders")
def get_user_orders(
    user_id: int,                       # Path parameter (in URL path)
    status: str = "active",             # Query parameter (not in URL path)
    page: int = 1                       # Query parameter (not in URL path)
):
    return {
        "user_id": user_id,
        "status_filter": status,
        "page": page
    }

from fastapi import FastAPI
from pydantic import BaseModel

# 1. Define your data schema
class Item(BaseModel):
    name: str
    description: str | None = None  # Optional field, defaults to None
    price: float
    tax: float | None = None
    is_offer: bool = False           # Optional field with default value

app = FastAPI()

# 2. Use the model as a parameter type hint in a route
@app.post("/items/")
def create_item(item: Item):
    # 'item' is an instance of the Item class with validated data
    total_price = item.price + (item.tax if item.tax else 0)
    return {
        "item_name": item.name,
        "total_price": total_price,
        "is_discounted": item.is_offer
    }