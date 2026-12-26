import re
from enum import Enum 
from pydantic import  BaseModel, Field, field_validator


class Subject (str, Enum):
    MATHEMATICS = "Mathematics"
    PHYSICAL_SCIENCES = "Physical Sciences"

class LearnerCreate (BaseModel):
    name: str = Field(min_length=3, max_length=50)
    subject: Subject
    grade: int = Field(ge=10, le=12)

    @field_validator("name", mode="before")
    @classmethod
    def validate_name(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Name cannot be blank or space only.")
        if not re.fullmatch(r"[A-Za-z '-]+", cleaned):
            raise ValueError("Name contains invalid characters.")
        return cleaned


