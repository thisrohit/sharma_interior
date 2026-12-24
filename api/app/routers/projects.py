from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, selectinload

from ..database import get_db
from ..models import Project
from ..schemas import ProjectDetailOut, ProjectOut

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=list[ProjectOut])
def list_projects(category: str | None = None, db: Session = Depends(get_db)):
    q = db.query(Project)
    if category:
        q = q.filter(Project.category == category)
    return q.order_by(Project.featured.desc(), Project.created_at.desc()).all()


@router.get("/featured", response_model=list[ProjectOut])
def featured_projects(db: Session = Depends(get_db)):
    return db.query(Project).filter(Project.featured.is_(True)).limit(6).all()


@router.get("/{slug}", response_model=ProjectDetailOut)
def get_project(slug: str, db: Session = Depends(get_db)):
    project = (
        db.query(Project)
        .options(selectinload(Project.updates))
        .filter(Project.slug == slug)
        .first()
    )
    if not project:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Project not found")
    return project
