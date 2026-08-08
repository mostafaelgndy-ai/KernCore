# Task: Replace Hero Card Emoji Icons with Images

## Objective

> **Note:** `$TargetMainFile` refers to `Hero.tsx`.

Refactor the Hero cards in `src/components/$TargetMainFile` so they display images from `public/hero/*.webp` instead of hardcoded emoji icons.

> **Project Root**
>
> ```
> src/KernCore_bolt.new/
> ```

---

# Current Implementation

The component currently defines the cards like this:

```ts
const cards = [
  { key: 'heroCardBanking', icon: '🏦' },
  { key: 'heroCardFintech', icon: '💳' },
  { key: 'heroCardRetail', icon: '🛒' },
  { key: 'heroCardManufacturing', icon: '🏭' },
  { key: 'heroCardLogistics', icon: '🚚' },
  { key: 'heroCardOilGas', icon: '⛽' },
  { key: 'heroCardTelco', icon: '📡' },
  { key: 'heroCardRealEstate', icon: '🏠' },
  { key: 'heroCardConstruction', icon: '🏗️' },
] as const;
```

It is later used in the carousel:

```tsx
const maxOffset = Math.max(0, cards.length - VISIBLE);
```

```tsx
{cards.map((card) => (
  <div
    key={card.key}
    className="shrink-0 bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center text-center"
    style={{ width: `calc(${100 / VISIBLE}% - 12px)` }}
  >
    <span className="text-4xl mb-3">
      {card.icon}
    </span>

    <span className="font-semibold text-navy text-sm">
      {t[card.key]}
    </span>
  </div>
))}
```

---

# Goal

Replace the emoji icons with images loaded from the `public/hero/` directory while preserving the existing carousel behavior.

---

# Requirements

## 1. Do NOT Hardcode Image Filenames

The implementation **must not** assume filenames such as:

* `1.webp`
* `2.webp`
* `3.webp`

or any other naming convention.

It must support **any** `.webp` files placed inside:

```
public/hero/
```

Examples:

```
public/hero/
    banking.webp
    fintech.webp
    retail.webp
```

or

```
public/hero/
    banking-card.webp
    logistics.webp
    company-a.webp
```

or any other valid `.webp` filename.

Changing filenames or adding/removing images should require **no changes** to `Hero.tsx`.

---

## 2. Keep `$TargetMainFile` Focused

`$TargetMainFile` must remain a presentation component.

Do **not** place:

* image discovery
* file scanning
* mapping logic
* asset management

inside the component.

It should only consume a reusable utility.

---

## 3. Create a Reusable Utility

Move all image-related logic into a dedicated utility under:

```
src/lib/
```

For example:

```
src/lib/getHeroImages.ts
```

or

```
src/lib/heroImages.ts
```

Choose the filename that best matches the project's conventions.

---

## 4. Maintainability

The utility should:

* encapsulate all asset-related logic
* be reusable
* have a single responsibility
* be easy to extend
* expose a clean API

---

## 5. Preserve Existing Behavior

The following must remain unchanged:

* carousel scrolling
* offset calculation
* layout
* responsiveness
* translations
* card ordering
* styling

Only replace the emoji with images.

---

## 6. Follow Next.js Best Practices

The solution should:

* follow idiomatic Next.js patterns
* avoid unnecessary runtime work
* avoid unnecessary re-renders
* respect the Server/Client Component boundary
* avoid introducing architecture regressions

---

## 7. Preserve Clean Architecture

Follow:

* Separation of Concerns
* Single Responsibility Principle
* Readability
* Maintainability
* Reusability

---

# Deliverables

1. Create a reusable utility inside `src/lib/`.
2. Refactor `$TargetMainFile` to consume the utility.
3. Replace emoji icons with images.
4. Support arbitrary `.webp` filenames inside `public/hero/`.
5. Preserve all existing UI behavior.

---

# Workflow (Mandatory)

You **must** follow the workflow below exactly.

## Phase 0 — Analyze

Analyze the architecture around `$TargetMainFile`.

Rules:

* Read **only** files that are directly related.
* Do **not** scan the entire repository.
* Read only the minimum set of files required to understand the implementation.

---

## Phase 1 — Planning

Create a detailed implementation plan at:

```
.plan/tasks/<slug>/183139_<slug>.md
```

Where:

* `<slug>` is a descriptive slug derived from this task.
* Do **not** use placeholders in the final filename.

The plan should include:

* architecture overview
* files to modify
* new files to create
* reasoning
* implementation steps
* potential risks
* validation strategy
* rollback considerations (if applicable)

---

## Phase 2 — User Review

Stop after writing the plan.

Ask the user to review it.

Do **not** implement anything.

---

## Phase 3 — Wait

Analyze the user's response.

Only continue after receiving explicit approval.

---

## Phase 4 — Implementation

Implementation is permitted **only** if the user explicitly replies with:

```
implement <plan-file>
```

where `<plan-file>` is the exact plan file created during Phase 1.

Without this explicit approval, you must not modify any source code.

---

# Current Role

Your current role is **Planner**.

You are **not** an implementer.

Your responsibilities are limited to:

* analyzing the relevant code
* creating the implementation plan
* requesting user approval

You must not write, edit, or refactor production code until explicit implementation approval is received.
