# Home Renovation Asset Bundle (Indian Context — Refresh to Full Makeover)

Contains 12 categorized home renovation images (4:3, high-res PNG) spanning **Essential (Refresh)**, **Mid-Range (Remodel)**, and **Premium (Full Makeover)** tiers across Indian apartments and independent homes, along with ready-to-import JSON and TypeScript metadata.

## Structure
- `images/` — 12 web-friendly kebab-case PNG files
- `data/homeRenovation.json` — Raw JSON array (great for FastAPI, Node, scripts, or CMS seeding)
- `data/homeRenovation.ts` — Typed TypeScript module with `tier`, `renovationScope` (`Refresh` | `Remodel` | `Full Makeover`), and `roomType` fields

## Quick Integration

### React / Vite / Next.js
1. Copy `images/*.png` to `public/images/home-renovation/`.
2. Copy `data/homeRenovation.ts` to `src/data/homeRenovation.ts`.
3. Import and filter by scope or tier:
   ```tsx
   import { homeRenovationCategories } from './data/homeRenovation';

   export function HomeRenovationShowcase({
     tierFilter = 'All',
     scopeFilter = 'All',
   }) {
     const items = homeRenovationCategories.filter((item) => {
       const matchTier = tierFilter === 'All' || item.tier === tierFilter;
       const matchScope = scopeFilter === 'All' || item.renovationScope === scopeFilter;
       return matchTier && matchScope;
     });

     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {items.map((item) => (
           <article key={item.id} className="rounded-xl overflow-hidden border">
             <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
             <div className="p-4">
               <div className="flex gap-2 text-xs uppercase tracking-wider opacity-70">
                 <span>{item.renovationScope}</span>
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
app.mount("/images/home-renovation", StaticFiles(directory="images"), name="home-renovation-images")

DATA = json.loads(Path("data/homeRenovation.json").read_text(encoding="utf-8"))

@app.get("/api/home-renovation")
def list_home_renovations(tier: str | None = None, scope: str | None = None):
    results = DATA
    if tier:
        results = [d for d in results if d["tier"].lower() == tier.lower()]
    if scope:
        results = [d for d in results if d["renovationScope"].lower() == scope.lower()]
    return results
```
