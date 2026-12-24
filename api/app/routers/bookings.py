from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, selectinload

from ..database import get_db
from ..deps import get_current_user
from ..models import Booking, Service, User
from ..schemas import BookingIn, BookingOut, BookingUpdateIn, BookingUpdateOut

router = APIRouter(prefix="/api/bookings", tags=["bookings"])


@router.post("", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
def create_booking(
    payload: BookingIn,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    service = db.get(Service, payload.service_id)
    if not service:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Service not found")
    booking = Booking(user_id=user.id, **payload.model_dump())
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


@router.get("", response_model=list[BookingOut])
def list_my_bookings(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return (
        db.query(Booking)
        .options(selectinload(Booking.service), selectinload(Booking.updates))
        .filter(Booking.user_id == user.id)
        .order_by(Booking.created_at.desc())
        .all()
    )


@router.get("/{booking_id}", response_model=BookingOut)
def get_booking(booking_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    booking = (
        db.query(Booking)
        .options(selectinload(Booking.service), selectinload(Booking.updates))
        .filter(Booking.id == booking_id)
        .first()
    )
    if not booking or (booking.user_id != user.id and user.role != "admin"):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Booking not found")
    return booking


@router.post("/{booking_id}/updates", response_model=BookingUpdateOut, status_code=status.HTTP_201_CREATED)
def add_booking_update(
    booking_id: int,
    payload: BookingUpdateIn,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    booking = db.get(Booking, booking_id)
    if not booking or (booking.user_id != user.id and user.role != "admin"):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Booking not found")
    if user.role != "admin":
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only admins can post updates")
    from ..models import BookingUpdate

    update = BookingUpdate(booking_id=booking_id, **payload.model_dump())
    db.add(update)
    if payload.status:
        booking.status = payload.status if payload.status in {"pending", "confirmed", "in-progress", "completed", "cancelled"} else booking.status
    db.commit()
    db.refresh(update)
    return update
