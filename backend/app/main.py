from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from . import models, schemas, database
from .database import engine, get_db
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Personal Tools Hub API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from fastapi.middleware.wsgi import WSGIMiddleware
from starlette.middleware.base import BaseHTTPMiddleware

class StripPathMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        if request.url.path.startswith("/api"):
            request.scope["path"] = request.url.path[4:]
        return await call_next(request)

app.add_middleware(StripPathMiddleware)

@app.get("/")
def read_root():
    return {"message": "Welcome to Personal Tools Hub API"}

@app.get("/models/", response_model=List[schemas.LLMModel])
def read_models(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    models_list = db.query(models.LLMModel).offset(skip).limit(limit).all()
    return models_list

@app.post("/models/", response_model=schemas.LLMModel)
def create_model(model: schemas.LLMModelCreate, db: Session = Depends(get_db)):
    db_model = models.LLMModel(**model.model_dump())
    db.add(db_model)
    db.commit()
    db.refresh(db_model)
    return db_model

@app.get("/models/{model_id}", response_model=schemas.LLMModel)
def read_model(model_id: int, db: Session = Depends(get_db)):
    db_model = db.query(models.LLMModel).filter(models.LLMModel.id == model_id).first()
    if db_model is None:
        raise HTTPException(status_code=404, detail="Model not found")
    return db_model
