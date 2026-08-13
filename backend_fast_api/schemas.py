from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class ProductCreate(BaseModel):
    name: str
    description: Optional[str] = ""
    price: float
    quantity: Optional[int] = 0
    category: Optional[str] = ""


class ProductUpdate(BaseModel):
    name: str
    description: Optional[str] = ""
    price: float
    quantity: Optional[int] = 0
    category: Optional[str] = ""


class ProductOut(BaseModel):
    id: int
    name: str
    description: Optional[str] = ""
    price: float
    quantity: int
    category: Optional[str] = ""
    created_at: datetime

    class Config:
        from_attributes = True
