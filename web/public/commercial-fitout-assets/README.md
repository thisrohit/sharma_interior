# Commercial Fit-out Asset Bundle (Indian Context — Offices, Retail & Hospitality)

Contains 12 categorized commercial fit-out images (4:3, high-res PNG) spanning **Offices**, **Retail**, and **Hospitality** across **Essential**, **Mid-Range**, and **Premium** tiers, along with ready-to-import JSON and TypeScript metadata.

## Structure
- `images/` — 12 web-friendly kebab-case PNG files
- `data/commercialFitout.json` — Raw JSON array (great for FastAPI, Node, scripts, or CMS seeding)
- `data/commercialFitout.ts` — Typed TypeScript module with `tier` and `sector` (`Offices` | `Retail` | `Hospitality`) filter fields

## Quick Integration

### React / Vite / Next.js
1. Copy `images/*.png` to `public/images/commercial-fitout/`.
2. Copy `data/commercialFitout.ts` to `src/data/commercialFitout.ts`.
3. Import and filter by sector or tier:
   ```tsx
   import { commercialFitoutCategories } from './data/commercialFitout';

   export function CommercialFitoutShowcase({
     tierFilter = 'All',
     sectorFilter = 'All',
   }) {
     const items = commercialFitoutCategories.filter((item) => {
       const matchTier = tierFilter === 'All' || item.tier === tierFilter;
       const matchSector = sectorFilter === 'All' || item.sector === sectorFilter;
       return matchTier && matchSector;
     });

     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {items.map((item) => (
           <article key={item.id} className="rounded-xl overflow-hidden border">
             <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
             <div className="p-4">
               <div className="flex gap-2 text-xs uppercase tracking-wider opacity-70">
                 <span>{item.sector}</span>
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
app.mount("/images/commercial-fitout", StaticFiles(directory="images"), name="commercial-fitout-images")

DATA = json.loads(Path("data/commercialFitout.json").read_text(encoding="utf-8"))

@app.get("/api/commercial-fitouts")
def list_commercial_fitouts(tier: str | None = None, sector: str | None = None):
    results = DATA
    if tier:
        results = [d for d in results if d["tier"].lower() == tier.lower()]
    if sector:
        results = [d for d in results if d["sector"].lower() == sector.lower()]
    return results
```
