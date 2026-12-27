
import re
from enum import Enum
from datetime import datetime
from pydantic import ConfigDict

from pydantic import BaseModel, Field, field_validator


class Subject(str, Enum):
    MATHEMATICS = "Mathematics"
    PHYSICAL_SCIENCES = "Physical Sciences"

class LearnerRead(BaseModel):
    id: int
    name: str
    subject: Subject
    grade: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
    
class LearnerCreate(BaseModel):
    name: str = Field(min_length=3, max_length=50)
    subject: Subject
    grade: int = Field(ge=10, le=12)

    @field_validator("name", mode="before")
    @classmethod
    def validate_name(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Name must be text.")

        cleaned = value.strip()

        if not cleaned:
            raise ValueError("Name cannot be blank or space only.")

        if not re.fullmatch(r"[A-Za-z '-]+", cleaned):
            raise ValueError("Name contains invalid characters.")

        return cleaned
