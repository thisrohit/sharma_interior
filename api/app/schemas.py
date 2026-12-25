import datetime as dt

from pydantic import BaseModel, EmailStr


# ---------- Auth ----------
class SignupIn(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: str | None = None


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str | None = None
    role: str
    created_at: dt.datetime

    model_config = {"from_attributes": True}


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class UserUpdate(BaseModel):
    name: str | None = None
    phone: str | None = None


# ---------- Projects / Services ----------
class ProjectOut(BaseModel):
    id: int
    title: str
    slug: str
    category: str
    space_type: str | None = None
    status: str = "completed"
    description: str
    location: str | None = None
    images: list[str]
    featured: bool
    created_at: dt.datetime

    model_config = {"from_attributes": True}


class ProjectUpdateIn(BaseModel):
    title: str
    description: str
    status: str = "in-progress"


class ProjectUpdateOut(ProjectUpdateIn):
    id: int
    project_id: int
    created_at: dt.datetime

    model_config = {"from_attributes": True}


class ProjectDetailOut(ProjectOut):
    updates: list[ProjectUpdateOut] = []


class ServiceOut(BaseModel):
    id: int
    name: str
    slug: str
    description: str
    icon: str | None = None
    price_range: str | None = None

    model_config = {"from_attributes": True}


# ---------- Testimonials ----------
class TestimonialIn(BaseModel):
    name: str
    flat_detail: str
    rating: int = 5
    text: str


class TestimonialOut(TestimonialIn):
    id: int
    created_at: dt.datetime

    model_config = {"from_attributes": True}


# ---------- Enquiries ----------
class EnquiryIn(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    service_id: int | None = None
    message: str


class EnquiryOut(EnquiryIn):
    id: int
    status: str
    created_at: dt.datetime

    model_config = {"from_attributes": True}


# ---------- Bookings ----------
class BookingIn(BaseModel):
    service_id: int
    preferred_date: dt.date | None = None
    details: str | None = None


class BookingUpdateIn(BaseModel):
    title: str
    description: str
    status: str = "in-progress"


class BookingUpdateOut(BookingUpdateIn):
    id: int
    booking_id: int
    created_at: dt.datetime

    model_config = {"from_attributes": True}


class BookingOut(BaseModel):
    id: int
    user_id: int
    service_id: int
    preferred_date: dt.date | None = None
    details: str | None = None
    status: str
    created_at: dt.datetime
    service: ServiceOut | None = None
    updates: list[BookingUpdateOut] = []

    model_config = {"from_attributes": True}


class StatusUpdate(BaseModel):
    status: str


# ---------- Admin ----------
class EstimateIn(BaseModel):
    scope: str
    tier: str
    area: int
    addons: list[str] = []
    total: int
    market_total: int
    timeline: str


class EstimateOut(EstimateIn):
    id: int
    created_at: dt.datetime

    model_config = {"from_attributes": True}


class AdminStats(BaseModel):
    users: int
    enquiries: int
    bookings: int
    testimonials: int
    projects: int
    services: int
    estimates: int
    new_enquiries: int
    pending_bookings: int


# ---------- Dashboard ----------
class DashboardSummary(BaseModel):
    total_bookings: int
    active_bookings: int
    completed_bookings: int
    recent_bookings: list[BookingOut]
