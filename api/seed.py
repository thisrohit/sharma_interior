"""Seed the database with demo services, projects, and an admin user.

Run:  python seed.py   (from the api/ directory)
Demo login: admin@sharmainterior.com / admin123
"""

from app.database import Base, SessionLocal, engine
from app.models import Project, ProjectUpdate, Service, Testimonial, User
from app.security import hash_password

SERVICES = [
    ("Interior Design", "interior-design", "End-to-end interior design for homes and offices — concept to handover.", "Palette", "₹1.5L onwards"),
    ("Modular Kitchen", "modular-kitchen", "Custom modular kitchens with premium hardware, soft-close shutters and smart storage.", "ChefHat", "₹80K onwards"),
    ("False Ceiling & Lighting", "false-ceiling", "Designer false ceilings, cove lighting, LED layouts and ambient mood lighting.", "Lightbulb", "₹40K onwards"),
    ("Wardrobe & Storage", "wardrobe-storage", "Walk-in wardrobes, TV units, study units and space-saving storage solutions.", "DoorOpen", "₹60K onwards"),
    ("Home Renovation", "home-renovation", "Structural and aesthetic renovation — refresh, remodel or full makeover.", "Hammer", "₹1L onwards"),
    ("Commercial Fit-out", "commercial-fitout", "Offices, retail and hospitality interiors designed for brand and function.", "Building2", "On consultation"),
]

RES = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200"
LIVING = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
BED = "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200"
BALC = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
KITCHEN = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200"
KITCHEN2 = "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200"
OFFICE = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200"
SHOWROOM = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
CAR = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200"
CAFE = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200"
BATH = "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200"
STUDY = "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200"
DINING = "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200"

PROJECTS = [
    # ---------- RESIDENTIAL ----------
    {"title": "Greentech Residency — 3BHK Full Home", "slug": "greentech-residency-3bhk", "category": "residential", "space_type": "Full Home Interiors", "status": "completed", "description": "Complete interior for a 3BHK at Greentech Residency, Dharapur — living, dining, three bedrooms, kitchen and utility, delivered in 4 months.", "location": "Greentech Residency, Dharapur, Guwahati", "featured": True, "images": [RES, LIVING, BED], "updates": [("Handover", "All rooms handed over. Client delighted with the warm neutrals and hidden storage.", "completed")]},
    {"title": "Living Room — Maligaon", "slug": "living-room-maligaon", "category": "residential", "space_type": "Living Room", "status": "completed", "description": "TV unit with fluted panelling, cove lighting and a reading corner for a family home near Maligaon.", "location": "Maligaon, Guwahati", "featured": True, "images": [LIVING, RES], "updates": []},
    {"title": "Master Bedroom — Geetanagar", "slug": "master-bedroom-geetanagar", "category": "residential", "space_type": "Bedroom", "status": "completed", "description": "Walk-in wardrobe, upholstered headboard wall and soft cove lighting for a couple's retreat.", "location": "Geetanagar, Guwahati", "featured": False, "images": [BED, BALC], "updates": []},
    {"title": "Balcony Makeover — Zoo Road", "slug": "balcony-zoo-road", "category": "residential", "space_type": "Balcony", "status": "completed", "description": "A neglected 4ft balcony turned into an evening lounge — deck tiles, planter wall and warm string lighting.", "location": "Zoo Road, Guwahati", "featured": True, "images": [BALC, LIVING], "updates": []},
    {"title": "Kids Room & Study — Kahilipara", "slug": "kids-room-study-kahilipara", "category": "residential", "space_type": "Kids Room / Study", "status": "ongoing", "description": "Two-in-one room: study desk by day, bunk + play zone by evening. Currently on site.", "location": "Kahilipara, Guwahati", "featured": False, "images": [STUDY, BED], "updates": [("Civil work", "False ceiling and wiring complete. Painting starts next week.", "in-progress")]},
    {"title": "Dining & Pooja Unit — Boragaon", "slug": "dining-pooja-boragaon", "category": "residential", "space_type": "Dining / Pooja", "status": "completed", "description": "Six-seater dining with back-lit crockery unit and a serene pooja niche with jaali screens.", "location": "Boragaon, Guwahati", "featured": False, "images": [DINING, LIVING], "updates": []},
    {"title": "Compact Flat — Tihu", "slug": "compact-flat-tihu", "category": "residential", "space_type": "1BHK Apartment", "status": "completed", "description": "Smart space planning for a 1BHK — sofa-cum-bed, wall-mounted study and floor-to-ceiling storage.", "location": "Tihu, Guwahati", "featured": False, "images": [RES, STUDY], "updates": []},
    {"title": "Guest Bedroom — Bijaynagar", "slug": "guest-bedroom-bijaynagar", "category": "residential", "space_type": "Bedroom", "status": "completed", "description": "Minimal guest room with daybed, concealed wardrobe and picture-frame moulding.", "location": "Bijaynagar, Guwahati", "featured": False, "images": [BED, RES], "updates": []},
    {"title": "Bungalow Exterior & Garden — Mirza", "slug": "bungalow-mirza", "category": "residential", "space_type": "Exterior / Garden", "status": "completed", "description": "Portico seating, pathway lighting and garden landscaping for a corner bungalow.", "location": "Mirza, Guwahati", "featured": False, "images": [BALC, RES], "updates": []},

    # ---------- KITCHEN ----------
    {"title": "L-Shaped Kitchen — Proptech Heights", "slug": "l-shaped-kitchen-proptech", "category": "kitchen", "space_type": "L-Shaped Modular Kitchen", "status": "completed", "description": "A golden-goose L-shaped kitchen at Proptech Heights — quartz top, tall units and a breakfast counter.", "location": "Proptech Heights, Guwahati", "featured": True, "images": [KITCHEN, KITCHEN2], "updates": [("Handover", "Kitchen commissioned and handed over on schedule.", "completed")]},
    {"title": "Island Kitchen — Fancy Bazar", "slug": "island-kitchen-fancy-bazar", "category": "kitchen", "space_type": "Island Kitchen", "status": "completed", "description": "Waterfall island in Calcutta marble with bar seating — the heart of an open-plan home.", "location": "Fancy Bazar, Guwahati", "featured": True, "images": [KITCHEN2, KITCHEN], "updates": []},
    {"title": "U-Shaped Kitchen — Maligaon", "slug": "u-shaped-kitchen-maligaon", "category": "kitchen", "space_type": "U-Shaped Kitchen", "status": "completed", "description": "Maximum storage U-layout for a joint family — heavy-duty shutters, deep drawers and a utility yard.", "location": "Maligaon, Guwahati", "featured": False, "images": [KITCHEN, RES], "updates": []},
    {"title": "Parallel Kitchen — Panjabari", "slug": "parallel-kitchen-panjabari", "category": "kitchen", "space_type": "Parallel Kitchen", "status": "ongoing", "description": "Galley-style parallel kitchen with smart pull-out pantry systems for a compact flat.", "location": "Panjabari, Guwahati", "featured": False, "images": [KITCHEN2, STUDY], "updates": []},
    {"title": "Straight Kitchen — Beltola", "slug": "straight-kitchen-beltola", "category": "kitchen", "space_type": "Straight Kitchen", "status": "completed", "description": "Clean straight-run kitchen for a rental-friendly apartment — easy to clean, easy on budget.", "location": "Beltola, Guwahati", "featured": False, "images": [KITCHEN, DINING], "updates": []},

    # ---------- COMMERCIAL ----------
    {"title": "Corporate Office — GS Road", "slug": "office-gs-road", "category": "commercial", "space_type": "Office Space", "status": "completed", "description": "Open-plan office for a fintech startup — 40 workstations, 4 cabins, boardroom and pantry.", "location": "GS Road, Guwahati", "featured": True, "images": [OFFICE, STUDY], "updates": []},
    {"title": "Car Showroom — Beltola", "slug": "car-showroom-beltola", "category": "commercial", "space_type": "Car Showroom", "status": "completed", "description": "Display floor with polished epoxy, illuminated plinths and a premium customer lounge.", "location": "Beltola, Guwahati", "featured": False, "images": [CAR, OFFICE], "updates": []},
    {"title": "Retail Showroom — Paltan Bazaar", "slug": "retail-showroom-paltan", "category": "commercial", "space_type": "Showroom", "status": "completed", "description": "Boutique showroom with glass frontage, modular displays and warm accent lighting.", "location": "Paltan Bazaar, Guwahati", "featured": False, "images": [SHOWROOM, CAFE], "updates": []},
    {"title": "Specialty Café — Uzan Bazar", "slug": "cafe-uzan-bazar", "category": "commercial", "space_type": "Café", "status": "completed", "description": "A 1,200 sq ft café with rattan lighting, terrazzo counter and a curved banquette.", "location": "Uzan Bazar, Guwahati", "featured": True, "images": [CAFE, KITCHEN], "updates": []},
    {"title": "Clinic Interior — Zoo Road", "slug": "clinic-zoo-road", "category": "commercial", "space_type": "Clinic / Healthcare", "status": "ongoing", "description": "Calming dental clinic — sage green palette, seamless flooring and a quiet waiting lounge.", "location": "Zoo Road, Guwahati", "featured": False, "images": [OFFICE, BATH], "updates": [("Finishes", "Flooring and wall texture underway; joinery in production.", "in-progress")]},

    # ---------- RENOVATION ----------
    {"title": "Full Renovation — Rajdhani Nagar", "slug": "renovation-rajdhani-nagar", "category": "renovation", "space_type": "Full Home Renovation", "status": "completed", "description": "20-year-old flat completely rebuilt — new bathrooms, re-laid flooring, fresh electricals.", "location": "Rajdhani Nagar, Guwahati", "featured": False, "images": [BATH, RES], "updates": []},
    {"title": "Bathroom Revamp — Dispur", "slug": "bathroom-dispur", "category": "renovation", "space_type": "Bathroom", "status": "completed", "description": "Wet-area waterproofing, anti-skid tiles and backlit mirror for a family bathroom.", "location": "Dispur, Guwahati", "featured": False, "images": [BATH, LIVING], "updates": []},
]


TESTIMONIALS = [
    ("Ananya Das", "Dharapur", 5, "We handed them a basic 3BHK and they gave us a home. The living room panelling is the first thing guests notice. Worth every rupee."),
    ("Vikram Nath", "Guwahati", 5, "The L-shaped kitchen they made for us is honestly better than the showroom photos. Soft-close everything, zero rattles after a year."),
    ("Priya Bordoloi", "Maligaon", 5, "I was skeptical about the balcony makeover — thought it'd be a waste of money. Now it's my favourite room in the house, every single evening."),
    ("Rohan Mehta", "Uzan Bazar", 5, "Our café would not look half as good without them. They understood that a commercial space needs to work as hard as it looks. Footfall proves it."),
    ("Simanta Deka", "Geetanagar", 4, "Master bedroom turned out beautifully — the cove lighting at night is something else. Only reason for 4 stars is the wardrobe took a week longer than promised."),
    ("Mitali Bhattacharjee", "Boragaon", 5, "The pooja unit they designed feels so peaceful. My mother cried when she saw it. That says everything."),
    ("Farhan Ali", "Tihu", 5, "1BHK, small space, but they made it feel huge. Every inch has a purpose. Best money I spent on the flat."),
    ("Kokilavva Sarma", "Bijaynagar", 5, "Guest room looks so premium that our relatives keep asking who did it. Clean work, finished on time, no mess left behind."),
    ("Jiten Rabha", "Mirza", 4, "Garden and portico lighting look great. Monsoon drainage near the pathway needed a small fix which they sorted within two days."),
    ("Debashree Gogoi", "Paltan Bazaar", 5, "Our boutique showroom finally looks like the brand we wanted. Display lighting makes the products pop. Sales staff are happier too."),
    ("Arup Konwar", "GS Road", 5, "40 workstations, 4 cabins, one boardroom — delivered exactly as the 3D walkthrough showed. Our team actually wants to come to office now."),
    ("Nilakshi Hazarika", "Kahilipara", 4, "Kids' room is still on site but what they've done so far is impressive. The bunk-cum-study concept is clever. Will update after completion."),
]


def main():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(Service).count() == 0:
            for name, slug, desc, icon, price in SERVICES:
                db.add(Service(name=name, slug=slug, description=desc, icon=icon, price_range=price))
            db.commit()

        if db.query(Project).count() == 0:
            for p in PROJECTS:
                updates = p.pop("updates")
                project = Project(**p)
                db.add(project)
                db.flush()
                for title, desc, status in updates:
                    db.add(ProjectUpdate(project_id=project.id, title=title, description=desc, status=status))
            db.commit()

        if db.query(Testimonial).count() == 0:
            for name, flat, rating, text in TESTIMONIALS:
                db.add(Testimonial(name=name, flat_detail=flat, rating=rating, text=text))
            db.commit()

        for email, name, password in [
            ("admin@sharmainterior.com", "Arun Sharma", "admin123"),
            ("rohitsharma30j@gmail.com", "Rohit Sharma", "1403"),
        ]:
            existing = db.query(User).filter(User.email == email).first()
            if existing:
                existing.role = "admin"
                existing.hashed_password = hash_password(password)
            else:
                db.add(
                    User(
                        name=name,
                        email=email,
                        hashed_password=hash_password(password),
                        role="admin",
                    )
                )
        db.commit()
        print("Seed complete.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
