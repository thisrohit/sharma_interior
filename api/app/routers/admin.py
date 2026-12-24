from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import get_admin_user
from ..models import Booking, Enquiry, Project, ProjectUpdate, Service, User
from ..schemas import (
    BookingOut,
    EnquiryOut,
    ProjectOut,
    ProjectUpdateIn,
    ProjectUpdateOut,
    ServiceOut,
    UserOut,
)

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/users", response_model=list[UserOut])
def list_users(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(User).order_by(User.created_at.desc()).all()


@router.get("/projects", response_model=list[ProjectOut])
def admin_projects(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(Project).order_by(Project.created_at.desc()).all()


@router.post("/projects/{project_id}/updates", response_model=ProjectUpdateOut, status_code=201)
def add_project_update(
    project_id: int,
    payload: ProjectUpdateIn,
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    project = db.get(Project, project_id)
    if not project:
        from fastapi import HTTPException

        raise HTTPException(404, "Project not found")
    update = ProjectUpdate(
        project_id=project_id,
        title=payload.title,
        description=payload.description,
        status=payload.status,
    )
    db.add(update)
    db.commit()
    db.refresh(update)
    return update


@router.get("/enquiries", response_model=list[EnquiryOut])
def admin_enquiries(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(Enquiry).order_by(Enquiry.created_at.desc()).all()


@router.get("/bookings", response_model=list[BookingOut])
def admin_bookings(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(Booking).order_by(Booking.created_at.desc()).all()


@router.get("/services", response_model=list[ServiceOut])
def admin_services(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(Service).all()
