from fastapi import Depends,FastAPI
from models import Product
from database import Session, engine
from sqlalchemy.orm import session
import database_models
from fastapi.middleware.cors import CORSMiddleware

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

database_models.Base.metadata.create_all(bind=engine)

@app.get('/')


def greet():
    return "Hi! welcome to Credixa."

products=[
    Product(id=1,name="laptop",description="hp laptop",price=90000,quantity=2),
    Product(id=2,name="phone",description="iphone",price=100000,quantity=2),
    Product(id=3,name="tablet",description="android tablet",price=30000,quantity=5),
    Product(id=9,name="monitor",description="24-inch LED monitor",price=15000,quantity=3),
    Product(id=5,name="keyboard",description="mechanical keyboard",price=5000,quantity=10)
]

def get_db(): #activating the session server 
    db =Session()
    try:
        yield db 
    finally:
        db.close() #closing the server after it's used

def init_db():
    db=Session()
    count = db.query(database_models.Product).count
    if count==0:
        for product in products:
            db.add(database_models.Product(**product.model_dump()))
    db.commit()

init_db()

@app.get('/products')
def get_products(db:session=Depends(get_db)):
    db_products= db.query(database_models.Product).all()

    return db_products

@app.get("/products/{id}")
def get_product_by_id(id:int, db:session=Depends(get_db)): 
        db_products= db.query(database_models.Product).filter(database_models.Product.id==id).first()
        if db_products :
            return db_products
        return "product not found"

@app.post("/products")
def add_product(product: Product, db:session=Depends(get_db)):
    db.add(database_models.Product(**product.model_dump()))
    db.commit()
    return product

@app.put("/products")
def update_product(id: int , product: Product, db:session=Depends(get_db)):
    db_product= db.query(database_models.Product).filter(database_models.Product.id==id).first()
    if db_product:
        db_product.name=product.name
        db_product.description=product.description
        db_product.price=product.price
        db_product.quantity=product.quantity
        db.commit()
        return "Product updated"
    else:
        return "Product can't be updated"
@app.delete("/products")
def delete_product(id: int, db:session=Depends(get_db)):
        db_product= db.query(database_models.Product).filter(database_models.Product.id==id).first()
        if db_product:
             db.delete(db_product)
             db.commit()
             return "Deletion successful"
        else:
            return "Deletion unsuccessful"
