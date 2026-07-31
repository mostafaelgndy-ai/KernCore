# Plan: Replace Hero Card Emoji Icons with Images

## Architecture Overview

The Hero component currently hardcodes emoji icons alongside translation keys in a `cards` array. We need to replace the emoji with images discovered dynamically from `public/hero/*.webp`, without hardcoding filenames.

**Key insight:** The `cards` array serves two purposes:
1. **Carousel data** — 9 cards with translation keys (`heroCardBanking`, etc.)
2. **Image source** — currently emoji, needs to become image paths

The translation keys are the stable, ordered contract (9 keys, 9 cards). The images in `public/hero/` are the variable asset. The utility must discover images at build time and map them to the card keys by **index** (sorted alphabetically), so that adding/removing/renaming `.webp` files requires zero changes to `Hero.tsx`.

**Project note:** This is a Vite + React + TypeScript project (not Next.js). The "Next.js best practices" in the task are a generic template. We apply the *spirit* of those practices to Vite/React: static asset handling via Vite's `public/` directory, no unnecessary runtime work, clean separation of concerns.

## Files to Modify

| File | Change |
|------|--------|
| `src/components/Hero.tsx` | Remove `icon` field from `cards` array; replace emoji `<span>` with `<img>` using image path from utility; import and call the utility |

## Files to Create

| File | Purpose |
|------|---------|
| `src/lib/heroImages.ts` | Reusable utility that discovers `.webp` files in `public/hero/` and returns sorted image paths |

## Detailed Design

### 1. Utility: `src/lib/heroImages.ts`

**Responsibility:** Discover and return image paths from `public/hero/`.

**Approach:** Use Vite's `import.meta.glob` to statically discover all `.webp` files in `public/hero/` at build time. This is the idiomatic Vite way to handle dynamic asset discovery without runtime file scanning.

```typescript
// src/lib/heroImages.ts

/**
 * Returns the public URL paths for all .webp images in the hero directory,
 * sorted alphabetically by filename.
 *
 * Uses Vite's import.meta.glob for build-time asset discovery — no runtime
 * file scanning, no hardcoded filenames. Adding, removing, or renaming
 * .webp files in public/hero/ requires no code changes.
 */
export function getHeroImagePaths(): string[] {
  // import.meta.glob returns a map of { path: loader } for all matching files.
  // We only need the keys (paths), not the loaders.
  const modules = import.meta.glob<string>('/hero/*.webp', {
    eager: true,
    query: 'url',
  })
  return Object.keys(modules).sort()
}
```

**Why `import.meta.glob`?**
- ✅ Build-time discovery — no runtime `fs` calls (impossible in browser anyway)
- ✅ No hardcoded filenames — discovers whatever `.webp` files exist
- ✅ Vite-idiomatic — the Vite equivalent of Next.js's static asset patterns
- ✅ Zero runtime work — the glob is resolved at build time
- ✅ Adding/removing/renaming images requires no code changes

**Why sort alphabetically?**
- Provides deterministic ordering
- The cards array (translation keys) is the stable ordered contract
- Images are matched to cards by index, so alphabetical sort gives a stable mapping

**Why `query: 'url'`?**
- Returns the public URL string directly (e.g., `/hero/banking.webp`)
- No need to import the actual image data — we just need the path for `<img src>`

### 2. Modified `Hero.tsx`

**Changes:**

1. **Remove `icon` from `cards` array** — the array now only carries `key` (translation key):
   ```typescript
   const cards = [
     { key: 'heroCardBanking' },
     { key: 'heroCardFintech' },
     { key: 'heroCardRetail' },
     { key: 'heroCardManufacturing' },
     { key: 'heroCardLogistics' },
     { key: 'heroCardOilGas' },
     { key: 'heroCardTelco' },
     { key: 'heroCardRealEstate' },
     { key: 'heroCardConstruction' },
   ] as const
   ```

2. **Import and call the utility** — get image paths once, outside the component (module scope) to avoid re-runs:
   ```typescript
   import { getHeroImagePaths } from '../lib/heroImages'
   ```

3. **Replace emoji `<span>` with `<img>`** — match image by index:
   ```tsx
   {cards.map((card, index) => {
     const imagePath = heroImagePaths[index]
     return (
       <div
         key={card.key}
         className="shrink-0 bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center text-center"
         style={{ width: `calc(${100 / VISIBLE}% - 12px)` }}
       >
       {imagePath ? (
         <img
           src={imagePath}
           alt={t[card.key]}
           className="w-12 h-12 mb-3 object-contain"
         />
       ) : (
         <div className="w-12 h-12 mb-3" />
       )}
       <span className="font-semibold text-navy text-sm">
         {t[card.key]}
       </span>
     </div>
   )})}
   ```

4. **Module-scope image path resolution** — call `getHeroImagePaths()` at module scope (not inside the component) so it runs once at import time, not on every render:
   ```typescript
   const heroImagePaths = getHeroImagePaths()
   ```

## What Stays Unchanged

- ✅ Carousel scrolling logic (`offset`, `prev`, `next`)
- ✅ Offset calculation (`maxOffset`, `translateX`)
- ✅ Layout (grid, flex, widths, gaps)
- ✅ Responsiveness (Tailwind classes)
- ✅ Translations (`t[card.key]`)
- ✅ Card ordering (9 cards in same order)
- ✅ Styling (shadows, rounded corners, colors)
- ✅ Navigation arrows and "Browse all projects" link
- ✅ RTL/LTR direction handling

## Implementation Steps

1. **Create `src/lib/heroImages.ts`** — the utility with `getHeroImagePaths()`
2. **Modify `src/components/Hero.tsx`**:
   - Add import for `getHeroImagePaths`
   - Remove `icon` field from `cards` array
   - Add module-scope `const heroImagePaths = getHeroImagePaths()`
   - Replace emoji `<span>` with conditional `<img>` (with fallback for missing images)
3. **Verify** — run `npm run build` to confirm `import.meta.glob` resolves correctly

## Potential Risks

| Risk | Mitigation |
|------|-----------|
| **Image count ≠ card count** (e.g., 3 images for 9 cards) | Conditional rendering: if `heroImagePaths[index]` is undefined, render a placeholder `<div>` of the same dimensions to preserve layout |
| **`import.meta.glob` not available** (wrong bundler) | Confirmed: project uses Vite 5.x, which supports `import.meta.glob` |
| **Images not loading at runtime** | Vite serves `public/` as static root; `/hero/*.webp` resolves to `public/hero/*.webp` |
| **TypeScript errors** | `import.meta.glob` with `query: 'url'` returns `Record<string, string>`; typed with `<string>` generic |
| **Layout shift when image loads** | Fixed `w-12 h-12` dimensions + `object-contain` prevents shift |

## Validation Strategy

1. **Build check:** `npm run build` — confirms `import.meta.glob` resolves and TypeScript compiles
2. **Runtime check:** `npm run dev` — verify carousel renders images, scrolling works, RTL/LTR works
3. **Dynamic discovery check:** Add a new `.webp` to `public/hero/`, confirm it appears without code changes
4. **Missing image check:** Confirm placeholder renders when fewer images than cards

## Rollback Considerations

- The change is isolated to `Hero.tsx` and one new file (`heroImages.ts`)
- Reverting is trivial: delete `heroImages.ts`, restore `icon` field and emoji `<span>` in `Hero.tsx`
- No changes to translations, context, or other components
- No database or external service dependencies
