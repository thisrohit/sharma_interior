# Interior Design Asset Bundle (Indian Context — Essential to Premium)

Contains 12 categorized interior design images (4:3, high-res PNG) covering **Homes & Offices** across **Essential (Normal/Budget-Friendly)**, **Mid-Range (Contemporary)**, and **Premium (Luxury)** tiers, along with ready-to-import JSON and TypeScript metadata.

## Structure
- `images/` — 12 web-friendly kebab-case PNG files
- `data/interiorDesigns.json` — Raw JSON array (great for FastAPI, Node, scripts, or CMS seeding)
- `data/interiorDesigns.ts` — Typed TypeScript module with `tier` (`Essential` | `Mid-Range` | `Premium`) and `spaceType` (`Home` | `Office`) filter fields

## Quick Integration

### React / Vite / Next.js
1. Copy `images/*.png` to `public/images/interior-design/`.
2. Copy `data/interiorDesigns.ts` to `src/data/interiorDesigns.ts`.
3. Import and filter by tier or space type:
   ```tsx
   import { interiorDesignCategories } from './data/interiorDesigns';

   export function InteriorDesignShowcase({
     tierFilter = 'All',
     spaceFilter = 'All',
   }) {
     const items = interiorDesignCategories.filter((item) => {
       const matchTier = tierFilter === 'All' || item.tier === tierFilter;
       const matchSpace = spaceFilter === 'All' || item.spaceType === spaceFilter;
       return matchTier && matchSpace;
     });

     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {items.map((item) => (
           <article key={item.id} className="rounded-xl overflow-hidden border">
             <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
             <div className="p-4">
               <div className="flex gap-2 text-xs uppercase tracking-wider opacity-70">
                 <span>{item.spaceType}</span>
                 <span>•</span>
                 <span>{item.tier}</span>
               </div>
               <h3 className="text-lg font-semibold mt-1">{item.title}</h3>
               <p className="text-sm mt-2">{item.description}</p>
             </div>
           </article>
         ))}
       </div>
     );
   }
   ```

### FastAPI Backend (Optional)
```python
import json
from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

app = FastAPI()
app.mount("/images/interior-design", StaticFiles(directory="images"), name="interior-design-images")

DATA = json.loads(Path("data/interiorDesigns.json").read_text(encoding="utf-8"))

@app.get("/api/interior-designs")
def list_interior_designs(tier: str | None = None, space_type: str | None = None):
    results = DATA
    if tier:
        results = [d for d in results if d["tier"].lower() == tier.lower()]
    if space_type:
        results = [d for d in results if d["spaceType"].lower() == space_type.lower()]
    return results
```
