# Wardrobe & Storage Asset Bundle (Indian Context — Essential to Premium)

Contains 12 categorized wardrobe, TV unit, study unit, and space-saving storage images (4:3, high-res PNG) tailored to Indian homes across **Essential**, **Mid-Range**, and **Premium** tiers, along with ready-to-import JSON and TypeScript metadata.

## Structure
- `images/` — 12 web-friendly kebab-case PNG files
- `data/wardrobeStorage.json` — Raw JSON array (great for FastAPI, Node, scripts, or CMS seeding)
- `data/wardrobeStorage.ts` — Typed TypeScript module with `tier` and `category` filter fields

## Quick Integration

### React / Vite / Next.js
1. Copy `images/*.png` to `public/images/wardrobe-storage/`.
2. Copy `data/wardrobeStorage.ts` to `src/data/wardrobeStorage.ts`.
3. Import and filter by category or tier:
   ```tsx
   import { wardrobeStorageCategories } from './data/wardrobeStorage';

   export function WardrobeStorageShowcase({
     tierFilter = 'All',
     categoryFilter = 'All',
   }) {
     const items = wardrobeStorageCategories.filter((item) => {
       const matchTier = tierFilter === 'All' || item.tier === tierFilter;
       const matchCategory = categoryFilter === 'All' || item.category === categoryFilter;
       return matchTier && matchCategory;
     });

     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {items.map((item) => (
           <article key={item.id} className="rounded-xl overflow-hidden border">
             <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
             <div className="p-4">
               <div className="flex gap-2 text-xs uppercase tracking-wider opacity-70">
                 <span>{item.category}</span>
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
app.mount("/images/wardrobe-storage", StaticFiles(directory="images"), name="wardrobe-storage-images")

DATA = json.loads(Path("data/wardrobeStorage.json").read_text(encoding="utf-8"))

@app.get("/api/wardrobe-storage")
def list_wardrobe_storage(tier: str | None = None, category: str | None = None):
    results = DATA
    if tier:
        results = [d for d in results if d["tier"].lower() == tier.lower()]
    if category:
        results = [d for d in results if d["category"].lower() == category.lower()]
    return results
```
