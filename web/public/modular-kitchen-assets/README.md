# Modular Kitchen Asset Bundle

Contains 12 categorized modular kitchen images (4:3, high-res PNG) along with ready-to-import JSON and TypeScript metadata.

## Structure
- `images/` — 12 web-friendly kebab-case PNG files
- `data/modularKitchens.json` — Raw JSON array (useful for FastAPI, Node, scripts, or CMS seeding)
- `data/modularKitchens.ts` — Typed TypeScript module for React/Vite/Next.js apps

## Quick Integration

### React / Vite / Next.js
1. Copy `images/*.png` to `public/images/modular-kitchen/` in your frontend project.
2. Copy `data/modularKitchens.ts` into `src/data/modularKitchens.ts`.
3. Import and render:
   ```tsx
   import { modularKitchenCategories } from './data/modularKitchens';

   export function ModularKitchenGrid() {
     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {modularKitchenCategories.map((item) => (
           <article key={item.id} className="rounded-xl overflow-hidden border">
             <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
             <div className="p-4">
               <span className="text-xs uppercase tracking-wider opacity-70">{item.group}</span>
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
Serve `images/` as static files and return `data/modularKitchens.json` directly from an endpoint:
```python
import json
from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

app = FastAPI()
app.mount("/images/modular-kitchen", StaticFiles(directory="images"), name="modular-kitchen-images")

DATA = json.loads(Path("data/modularKitchens.json").read_text(encoding="utf-8"))

@app.get("/api/modular-kitchens")
def list_modular_kitchens():
    return DATA
```
