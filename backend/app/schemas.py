from pydantic import BaseModel
from typing import Optional

class LLMModelBase(BaseModel):
    name: str
    provider: str
    context_window: str
    input_price: str
    output_price: str
    type: str
    description: str
    tags: str

class LLMModelCreate(LLMModelBase):
    pass

class LLMModel(LLMModelBase):
    id: int

    class Config:
        from_attributes = True
