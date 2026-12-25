const API_BASE = import.meta.env.VITE_API_URL ?? "/api";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  created_at: string;
}

export interface Service {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  price_range: string | null;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  space_type?: string | null;
  status?: string;
  description: string;
  location: string | null;
  images: string[];
  featured: boolean;
  created_at: string;
}

export interface ProjectDetail extends Project {
  updates: { id: number; title: string; description: string; status: string; created_at: string }[];
}

export interface Booking {
  id: number;
  user_id: number;
  service_id: number;
  preferred_date: string | null;
  details: string | null;
  status: string;
  created_at: string;
  service: Service | null;
  updates: { id: number; title: string; description: string; status: string; created_at: string }[];
}

export interface Testimonial {
  id: number;
  name: string;
  flat_detail: string;
  rating: number;
  text: string;
  created_at: string;
}

export interface DashboardSummary {
  total_bookings: number;
  active_bookings: number;
  completed_bookings: number;
  recent_bookings: Booking[];
}

export interface AdminStats {
  users: number;
  enquiries: number;
  bookings: number;
  testimonials: number;
  projects: number;
  services: number;
  estimates: number;
  new_enquiries: number;
  pending_bookings: number;
}

export interface AgentOption {
  n: number;
  label: string;
  kind: "color" | "pattern" | "furniture" | "image" | "clear" | string;
  surface?: string;
  hex?: string;
  pattern?: string;
  furniture_id?: string;
  image_url?: string;
  prompt?: string;
}

export interface AgentReply {
  reply: string;
  options: AgentOption[];
}

export interface EstimateRequest {
  id: number;
  scope: string;
  tier: string;
  area: number;
  addons: string[];
  total: number;
  market_total: number;
  timeline: string;
  created_at: string;
}

export interface Enquiry {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  service_id: number | null;
  message: string;
  status: string;
  created_at: string;
}

const TOKEN_KEY = "sharma_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  // public
  getProjects: (category?: string) =>
    request<Project[]>(`/projects${category ? `?category=${category}` : ""}`),
  getFeaturedProjects: () => request<Project[]>("/projects/featured"),
  getProject: (slug: string) => request<ProjectDetail>(`/projects/${slug}`),
  getServices: () => request<Service[]>("/services"),
  createEnquiry: (data: { name: string; email: string; phone?: string; service_id?: number | null; message: string }) =>
    request("/enquiries", { method: "POST", body: JSON.stringify(data) }),
  getTestimonials: () => request<Testimonial[]>("/testimonials"),
  createEstimate: (data: { scope: string; tier: string; area: number; addons: string[]; total: number; market_total: number; timeline: string }) =>
    request<EstimateRequest>("/estimates", { method: "POST", body: JSON.stringify(data) }),
  chatAgent: (message: string) =>
    request<AgentReply>("/agent/chat", { method: "POST", body: JSON.stringify({ message }) }),
  generateDesignImage: (prompt: string) =>
    request<{ url: string; prompt: string }>("/agent/generate", { method: "POST", body: JSON.stringify({ prompt }) }),
  editRoomPhoto: (image: string, prompt: string) =>
    request<{ image: string }>("/agent/edit-photo", { method: "POST", body: JSON.stringify({ image, prompt }) }),
  createTestimonial: (data: { name: string; flat_detail: string; rating: number; text: string }) =>
    request<Testimonial>("/testimonials", { method: "POST", body: JSON.stringify(data) }),

  // auth
  signup: (data: { name: string; email: string; password: string; phone?: string }) =>
    request<{ access_token: string; user: User }>("/auth/signup", { method: "POST", body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    request<{ access_token: string; user: User }>("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  me: () => request<User>("/auth/me"),
  updateMe: (data: { name?: string; phone?: string }) =>
    request<User>("/auth/me", { method: "PUT", body: JSON.stringify(data) }),

  // portal
  getBookings: () => request<Booking[]>("/bookings"),
  getBooking: (id: number) => request<Booking>(`/bookings/${id}`),
  createBooking: (data: { service_id: number; preferred_date?: string | null; details?: string | null }) =>
    request<Booking>("/bookings", { method: "POST", body: JSON.stringify(data) }),
  getDashboard: () => request<DashboardSummary>("/dashboard/summary"),

  // admin
  getAdminStats: () => request<AdminStats>("/admin/stats"),
  getAdminUsers: () => request<User[]>("/admin/users"),
  getAdminEnquiries: () => request<Enquiry[]>("/admin/enquiries"),
  getAdminBookings: () => request<Booking[]>("/admin/bookings"),
  getAdminTestimonials: () => request<Testimonial[]>("/admin/testimonials"),
  getAdminEstimates: () => request<EstimateRequest[]>("/estimates"),
  updateEnquiryStatus: (id: number, status: string) =>
    request(`/admin/enquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  updateBookingStatus: (id: number, status: string) =>
    request(`/admin/bookings/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
};
