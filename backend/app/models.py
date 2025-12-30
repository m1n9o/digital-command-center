from sqlalchemy import Column, Integer, String, Float, ARRAY
from .database import Base

class LLMModel(Base):
    __tablename__ = "llm_models"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    provider = Column(String, index=True)
    context_window = Column(String)
    input_price = Column(String)
    output_price = Column(String)
    type = Column(String) # Proprietary or Open Source
    description = Column(String)
    tags = Column(String) # Stored as comma-separated string for simplicity in SQLite/Postgres compatibility
