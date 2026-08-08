/// <reference types="vite/client" />

/**
 * Hero image discovery utility.
 *
 * Discovers all `.webp` images placed in `public/hero/` at build time using
 * Vite's `import.meta.glob`. Returns their public URL paths sorted
 * alphabetically by filename.
 *
 * This utility is the single source of truth for hero card images. Adding,
 * removing, or renaming `.webp` files in `public/hero/` requires **no**
 * changes to this file or to any component that consumes it.
 *
 * @returns Array of public URL paths (e.g. `/hero/banking.webp`) sorted
 *          alphabetically.
 */
export function getHeroImagePaths(): string[] {
  const modules = import.meta.glob("../assets/hero/*.webp", {
    eager: true,
    import: "default",
  });

  console.log("modules:", modules);
  console.log("keys:", Object.keys(modules));
  
  Object.values(modules).forEach(v => console.log(v));
  // @ts-ignore
  return Object.values(modules).sort();
}
