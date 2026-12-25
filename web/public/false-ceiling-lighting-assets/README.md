# False Ceiling & Lighting Asset Bundle (Indian Context — Essential to Premium)

Contains 12 categorized false ceiling and lighting images (4:3, high-res PNG) spanning **Essential**, **Mid-Range**, and **Premium** tiers across homes and offices, along with ready-to-import JSON and TypeScript metadata.

## Structure
- `images/` — 12 web-friendly kebab-case PNG files
- `data/falseCeilingLighting.json` — Raw JSON array (great for FastAPI, Node, scripts, or CMS seeding)
- `data/falseCeilingLighting.ts` — Typed TypeScript module with `tier`, `roomType`, `ceilingType`, and `lightingType` fields

## Quick Integration

### React / Vite / Next.js
1. Copy `images/*.png` to `public/images/false-ceiling-lighting/`.
2. Copy `data/falseCeilingLighting.ts` to `src/data/falseCeilingLighting.ts`.
3. Import and render:
   ```tsx
   import { falseCeilingLightingCategories } from './data/falseCeilingLighting';

   export function FalseCeilingShowcase({ tierFilter = 'All' }) {
     const items = falseCeilingLightingCategories.filter(
       (item) => tierFilter === 'All' || item.tier === tierFilter
     );

     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {items.map((item) => (
           <article key={item.id} className="rounded-xl overflow-hidden border">
             <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
             <div className="p-4">
               <div className="flex gap-2 text-xs uppercase tracking-wider opacity-70">
                 <span>{item.roomType}</span>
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
app.mount("/images/false-ceiling-lighting", StaticFiles(directory="images"), name="false-ceiling-lighting-images")

DATA = json.loads(Path("data/falseCeilingLighting.json").read_text(encoding="utf-8"))

@app.get("/api/false-ceiling-lighting")
def list_false_ceiling_lighting(tier: str | None = None, room_type: str | None = None):
    results = DATA
    if tier:
        results = [d for d in results if d["tier"].lower() == tier.lower()]
    if room_type:
        results = [d for d in results if d["roomType"].lower() == room_type.lower()]
    return results
```
