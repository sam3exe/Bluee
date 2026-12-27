from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.learner import Learner
from app.schemas.learner import LearnerCreate, LearnerRead

router = APIRouter(
    prefix="/learners",
    tags=["Learners"]
)


@router.post(
    "/",
    response_model=LearnerRead,
    status_code=status.HTTP_201_CREATED
)
def create_learner(
    learner_data: LearnerCreate,
    db: Session = Depends(get_db)
):
    learner = Learner(
        name=learner_data.name,
        subject=learner_data.subject.value,
        grade=learner_data.grade
    )

    db.add(learner)
    db.commit()
    db.refresh(learner)

    return learner