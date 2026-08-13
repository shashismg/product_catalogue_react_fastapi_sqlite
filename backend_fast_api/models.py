from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime
from database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String, nullable=False)
    description = Column(String, default="")
    price = Column(Float, nullable=False)
    quantity = Column(Integer, default=0)
    category = Column(String, default="")
    created_at = Column(DateTime, default=datetime.utcnow)
