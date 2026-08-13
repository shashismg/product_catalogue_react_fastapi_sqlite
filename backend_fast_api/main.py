from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from sqlalchemy import desc

from database import Base, engine, SessionLocal
import models
from schemas import ProductCreate, ProductUpdate, ProductOut

app = FastAPI(title="Product Catalogue API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def seed_database(db: Session):
    if db.query(models.Product).count() == 0:
        sample_products = [
            models.Product(name="Laptop", description="High performance laptop", price=999.99, quantity=5, category="Electronics"),
            models.Product(name="Mouse", description="Wireless mouse", price=29.99, quantity=20, category="Accessories"),
            models.Product(name="Keyboard", description="Mechanical keyboard", price=79.99, quantity=15, category="Accessories"),
            models.Product(name="Monitor", description="4K UHD Monitor", price=399.99, quantity=8, category="Electronics"),
        ]
        db.add_all(sample_products)
        db.commit()


@app.on_event("startup")
def on_startup():
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()


@app.get("/api/products")
def get_products(db: Session = Depends(get_db)):
    rows = db.query(models.Product).order_by(desc(models.Product.created_at)).all()
    return {
        "success": True,
        "data": [ProductOut.model_validate(r).model_dump() for r in rows],
        "count": len(rows),
    }


@app.get("/api/products/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db)):
    row = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"success": True, "data": ProductOut.model_validate(row).model_dump()}


@app.post("/api/products", status_code=201)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    if not product.name or product.price is None:
        raise HTTPException(status_code=400, detail="Name and price are required")

    row = models.Product(
        name=product.name,
        description=product.description or "",
        price=product.price,
        quantity=product.quantity or 0,
        category=product.category or "",
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "id": row.id, "message": "Product created successfully"}


@app.put("/api/products/{product_id}")
def update_product(product_id: int, product: ProductUpdate, db: Session = Depends(get_db)):
    row = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")

    row.name = product.name
    row.description = product.description
    row.price = product.price
    row.quantity = product.quantity
    row.category = product.category
    db.commit()
    return {"success": True, "message": "Product updated successfully"}


@app.delete("/api/products/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    row = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(row)
    db.commit()
    return {"success": True, "message": "Product deleted successfully"}


@app.get("/api/health")
def health_check():
    return {"status": "Backend is running"}


@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return JSONResponse(status_code=exc.status_code, content={"error": exc.detail})
