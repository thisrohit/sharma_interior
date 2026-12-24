"""Seed the database with demo services, projects, and an admin user.

Run:  python seed.py   (from the api/ directory)
Demo login: admin@sharmainterior.com / admin123
"""

from app.database import Base, SessionLocal, engine
from app.models import Project, ProjectUpdate, Service, User
from app.security import hash_password

SERVICES = [
    ("Interior Design", "interior-design", "End-to-end interior design for homes and offices — concept to handover.", "Palette", "₹1.5L onwards"),
    ("Modular Kitchen", "modular-kitchen", "Custom modular kitchens with premium hardware, soft-close shutters and smart storage.", "ChefHat", "₹80K onwards"),
    ("False Ceiling & Lighting", "false-ceiling", "Designer false ceilings, cove lighting, LED layouts and ambient mood lighting.", "Lightbulb", "₹40K onwards"),
    ("Wardrobe & Storage", "wardrobe-storage", "Walk-in wardrobes, TV units, study units and space-saving storage solutions.", "DoorOpen", "₹60K onwards"),
    ("Home Renovation", "home-renovation", "Structural and aesthetic renovation — refresh, remodel or full makeover.", "Hammer", "₹1L onwards"),
    ("Commercial Fit-out", "commercial-fitout", "Offices, retail and hospitality interiors designed for brand and function.", "Building2", "On consultation"),
]

PROJECTS = [
    {
        "title": "The Ivory Villa",
        "slug": "the-ivory-villa",
        "category": "residential",
        "description": "A 4BHK villa in Whitefield transformed with warm neutrals, fluted wall panelling and floor-to-ceiling windows that flood the living areas with light.",
        "location": "Whitefield, Bengaluru",
        "featured": True,
        "images": [
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        ],
        "updates": [
            ("Concept finalised", "Client approved the mood board and 3D walkthrough. Material selection underway.", "completed"),
            ("Civil & electrical rough-in", "False ceiling framework and concealed wiring completed across both floors.", "in-progress"),
        ],
    },
    {
        "title": "Olive Branch Café",
        "slug": "olive-branch-cafe",
        "category": "commercial",
        "description": "A specialty coffee shop with rattan pendants, terrazzo counters and a curved banquette that keeps customers lingering.",
        "location": "Indiranagar, Bengaluru",
        "featured": True,
        "images": [
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200",
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200",
        ],
        "updates": [],
    },
    {
        "title": "Modular Marvel — 3BHK",
        "slug": "modular-marvel-3bhk",
        "category": "modular",
        "description": "Full modular fit-out for a young family's apartment: L-shaped kitchen, puja unit, TV wall and five wardrobes in matte sage.",
        "location": "HSR Layout, Bengaluru",
        "featured": True,
        "images": [
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        ],
        "updates": [],
    },
    {
        "title": "Heritage Haven — Restoration",
        "slug": "heritage-haven-restoration",
        "category": "renovation",
        "description": "Careful restoration of a 1980s family home — original Mangalore tiles preserved, bathrooms rebuilt, layout opened up.",
        "location": "Jayanagar, Bengaluru",
        "featured": False,
        "images": [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
            "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200",
        ],
        "updates": [],
    },
    {
        "title": "Nordic Nest Studio",
        "slug": "nordic-nest-studio",
        "category": "commercial",
        "description": "A minimal content-creation studio with acoustic panelling, warm oak and dramatic cove lighting for shoots.",
        "location": "Koramangala, Bengaluru",
        "featured": True,
        "images": [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200",
        ],
        "updates": [],
    },
    {
        "title": "Serene Spaces — Penthouse",
        "slug": "serene-spaces-penthouse",
        "category": "residential",
        "description": "A sky-high penthouse with a double-height living room, marble accents and a landscaped terrace lounge.",
        "location": "UB City, Bengaluru",
        "featured": True,
        "images": [
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
            "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200",
        ],
        "updates": [],
    },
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

        if db.query(User).count() == 0:
            db.add(
                User(
                    name="Sharma Admin",
                    email="admin@sharmainterior.com",
                    hashed_password=hash_password("admin123"),
                    role="admin",
                )
            )
            db.commit()
        print("Seed complete.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
