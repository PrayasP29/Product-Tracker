from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

db_url= "postgresql://postgres:Guddu%40%4018@localhost:5432/learn"
engine=create_engine(db_url)
Session=sessionmaker(autocommit=False, autoflush=False, bind=engine)