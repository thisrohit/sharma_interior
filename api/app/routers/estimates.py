from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import get_admin_user
from ..models import EstimateRequest, User
from ..schemas import EstimateIn, EstimateOut

router = APIRouter(prefix="/api/estimates", tags=["estimates"])


@router.post("", response_model=EstimateOut, status_code=status.HTTP_201_CREATED)
def create_estimate(payload: EstimateIn, db: Session = Depends(get_db)):
    est = EstimateRequest(**payload.model_dump())
    db.add(est)
    db.commit()
    db.refresh(est)
    return est


@router.get("", response_model=list[EstimateOut])
def list_estimates(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(EstimateRequest).order_by(EstimateRequest.created_at.desc()).all()
