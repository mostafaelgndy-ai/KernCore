# Implementation Plan: Replace Hero Card Emoji Icons with Images

## Overview
Replace emoji icons in Hero component with images from public/hero/ directory while preserving existing behavior and following best practices.

## Current State
- Hero.tsx contains 9 cards with hardcoded emoji icons
- Emojis are displayed as text: `{card.icon}`
- Carousel behavior remains unchanged
- Images exist in public/hero/ (currently 1.webp, 2.webp, 3.webp)

## Requirements Analysis
1. Must replace emojis with images from public/hero/
2. Cannot hardcode filenames (no 1.webp, 2.webp assumptions)
3. Hero component must remain presentation-only
4. Create reusable utility in src/lib/
5. Preserve all existing UI behavior

## Solution Approach
1. Create `src/lib/heroImages.ts` utility that maps card keys to images
2. Utility will provide clean API for image resolution
3. Hero.tsx will consume utility to get images
4. Mapping logic centralized in utility for maintainability

## Files to Modify/Create
### Create: `src/lib/heroImages.ts`
- Central mapping of card keys to image imports
- Clean export API for consuming components
- Support for various image naming patterns
- Default fallback image option

### Modify: `src/components/Hero.tsx`
- Import utility from src/lib/
- Replace `card.icon` with `getHeroImage(card.key)`
- Maintain all existing layout and behavior
- Preserve carousel functionality

## Implementation Details

### Src/Lib/HeroImages.ts Design
```ts
// src/lib/heroImages.ts
import bankingImg from '@/public/hero/banking.webp';
import fintechImg from '@/public/hero/fintech.webp';
// ... other imports

// Type definition for mapping
type CardKey = 'heroCardBanking' | 'heroCardFintech' | /* ... */;

// Mapping interface
interface HeroImageMap {
  [key: string]: typeof bankingImg | typeof fintechImg | /* ... */ | null;
}

// Create mapping object
const heroImageMap: HeroImageMap = {
  'heroCardBanking': bankingImg,
  'heroCardFintech': fintechImg,
  // ... other mappings
  // Fallback for unknown keys
  '*': null,
};

/**
 * Get appropriate image for a hero card key
 * @param key - Card key to resolve image for
 * @returns Image path or null if no mapping found
 */
export function getHeroImage(key: string): string | undefined {
  // Normalize key to match mapping
  const normalizedKey = key.replace('heroCard', '');
  
  // Try exact match
  if (heroImageMap[normalizedKey]) {
    return heroImageMap[normalizedKey];
  }
  
  // Try prefix match
  const prefixes = Object.keys(heroImageMap).filter(k => k !== '*' && normalizedKey.startsWith(k));
  if (prefixes.length > 0) {
    return heroImageMap[prefixes[0]];
  }
  
  // Fallback
  return null;
}
```

### Hero Component Changes
1. Import utility: `import { getHeroImage } from '@/lib/heroImages';`
2. Replace icon rendering: `<span className="text-4xl mb-3">{card.icon}</span>` → `<img src={getHeroImage(card.key)} alt={`${card.key} icon`} className="w-12 h-12 object-contain" />`
3. Consider adding alt text for accessibility
4. Maintain all layout and styling classes

## Addressing Key Concerns

### 1. Avoiding Hardcoded Filenames
- Images are imported rather than referenced by string filename
- Utility handles mapping logic, not component
- Works with any filenames as long as mapping is updated appropriately

### 2. Keeping Hero Presentation-Only
- All image resolution logic moved to utility
- Hero component only consumes the API
- No direct file system access or image discovery in Hero

### 3. Preserving Behavior
- Carousel logic unchanged
- Offset calculation unchanged
- Layout and styling classes unchanged
- Translations unchanged
- Card ordering unchanged

### 4. Supporting Arbitrary Filenames
- Utility can be extended to support new naming schemes
- Adding/removing images only requires updating utility mapping
- Hero component remains unchanged

## Risk Mitigation
- Maintain backward compatibility with existing image imports
- Provide fallback for missing images
- Keep utility focused on single responsibility
- Comprehensive testing of mapping logic

## Validation Strategy
- Visual regression testing
- Ensure all 9 cards still display correctly
- Verify carousel functionality preserved
- Check image sizing and layout maintains consistency

## Rollback Plan
- If issues with image display, revert to emoji implementation
- Restore original icon code
- Utility implementation can be refined iteratively