from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import get_admin_user
from ..models import Booking, Enquiry, EstimateRequest, Project, ProjectUpdate, Service, Testimonial, User
from ..schemas import (
    AdminStats,
    BookingOut,
    EnquiryOut,
    ProjectOut,
    ProjectUpdateIn,
    ProjectUpdateOut,
    ServiceOut,
    StatusUpdate,
    TestimonialOut,
    UserOut,
)

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/stats", response_model=AdminStats)
def admin_stats(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return AdminStats(
        users=db.query(User).count(),
        enquiries=db.query(Enquiry).count(),
        bookings=db.query(Booking).count(),
        testimonials=db.query(Testimonial).count(),
        projects=db.query(Project).count(),
        services=db.query(Service).count(),
        estimates=db.query(EstimateRequest).count(),
        new_enquiries=db.query(Enquiry).filter(Enquiry.status == "new").count(),
        pending_bookings=db.query(Booking).filter(Booking.status == "pending").count(),
    )


@router.get("/testimonials", response_model=list[TestimonialOut])
def admin_testimonials(_admin: User = Depends(get_admin_user), db: Session = Depends(get_db)):
    return db.query(Testimonial).order_by(Testimonial.created_at.desc()).all()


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


@router.patch("/enquiries/{enquiry_id}")
def update_enquiry_status(
    enquiry_id: int,
    payload: StatusUpdate,
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    enquiry = db.get(Enquiry, enquiry_id)
    if not enquiry:
        from fastapi import HTTPException

        raise HTTPException(404, "Enquiry not found")
    enquiry.status = payload.status
    db.commit()
    return {"id": enquiry.id, "status": enquiry.status}


@router.patch("/bookings/{booking_id}")
def update_booking_status(
    booking_id: int,
    payload: StatusUpdate,
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    booking = db.get(Booking, booking_id)
    if not booking:
        from fastapi import HTTPException

        raise HTTPException(404, "Booking not found")
    booking.status = payload.status
    db.commit()
    return {"id": booking.id, "status": booking.status}
