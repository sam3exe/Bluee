import pytest
from pydantic import ValidationError

from app.schemas.learner import LearnerCreate, Subject


def test_learner_create_trims_name():
    learner = LearnerCreate(
        name=" Anne-Marie ",
        subject="Mathematics",
        grade=10
    )

    assert learner.name == "Anne-Marie"
    assert learner.subject == Subject.MATHEMATICS
    assert learner.grade == 10


def test_learner_create_rejects_invalid_grade():
    with pytest.raises(ValidationError):
        LearnerCreate(
            name="Anne-Marie",
            subject="Mathematics",
            grade=9
        )

def test_learner_create_rejects_invalid_subject():
    with pytest.raises(ValidationError):
        LearnerCreate(
            name="Anne-Marie",
            subject="Biology",
            grade=10
        )

def test_learner_create_rejects_blank_name():
    with pytest.raises(ValidationError):
        LearnerCreate(
            name="     ",
            subject="Mathematics",
            grade=10
        )