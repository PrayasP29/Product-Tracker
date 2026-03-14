from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Integer, Column, Float, String

Base=declarative_base()

class Product(Base):
    __tablename__="product"
    id= Column(Integer, primary_key=True, index=True, unique=True)
    name= Column(String, nullable=False)
    description=Column(String, nullable=False)
    price=Column(Float, nullable=False)
    quantity=Column(Float)
