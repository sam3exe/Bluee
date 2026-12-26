from datetime import datetime
from sqlalchemy import (CheckConstraint, DateTime, Integer, SmallInteger, String, func)
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class Learner(Base):
    __tablename__ = "learners"
    __table_args__ = (
        CheckConstraint("grade BETWEEN 10 AND 12", name="check_learner_grade"),
        CheckConstraint("subject IN ('Mathematics', 'Physical Sciences')", name="check_learner_subject"),
        CheckConstraint("name= btrim(name) AND char_length(name) >= 3", name="check_learner_name"),
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    name: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    subject: Mapped[str] = mapped_column(
        String(30),
        nullable=False
    )

    grade: Mapped[int] = mapped_column(
        SmallInteger,
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )