from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, selectinload

from ..database import get_db
from ..deps import get_current_user
from ..models import Booking, User
from ..schemas import BookingOut, DashboardSummary

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def summary(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    bookings = (
        db.query(Booking)
        .options(selectinload(Booking.service), selectinload(Booking.updates))
        .filter(Booking.user_id == user.id)
        .order_by(Booking.created_at.desc())
        .all()
    )
    return DashboardSummary(
        total_bookings=len(bookings),
        active_bookings=sum(1 for b in bookings if b.status in {"pending", "confirmed", "in-progress"}),
        completed_bookings=sum(1 for b in bookings if b.status == "completed"),
        recent_bookings=bookings[:5],
    )
