import images from "@/assets/images.json";
import type { Project, Testimonial } from "@/contexts/portfolio-data";
import { slugify } from "./text";

export { descriptionBlocks, formatPeriod, slugify, sortExperience, summary } from "./text";

type Variant = { src: string; width: number; height: number };
const manifest = images as Record<string, Variant[]>;

/** Known pixel size of an image, from the optimized-image manifest. */
export function imageSize(src: string) {
  const largest = manifest[src]?.at(-1);
  return largest ? { width: largest.width, height: largest.height } : undefined;
}

/** Slug from the database, or derived from the English title until the migration runs. */
export const projectSlug = (p: Project) => p.slug || slugify(p.title) || p.id;
export const projectHref = (p: Project) => `/projects/${projectSlug(p)}`;
export const isInProgress = (p: Project) => p.status === "in_progress";

/** Stock photos were placeholders, never screenshots of the product. */
const isStock = (src: string) => /images\.unsplash\.com/.test(src);

export function projectImages(p: Project) {
  const list = p.images?.length ? p.images : p.imageUrl ? [p.imageUrl] : [];
  return [...new Set(list)].filter((src) => src && !isStock(src));
}

export type Shape = "portrait" | "landscape" | "square" | "unknown";
export function shapeOf(src: string): Shape {
  const size = imageSize(src);
  if (!size) return "unknown";
  const ratio = size.height / size.width;
  if (ratio >= 1.4) return "portrait";
  if (ratio <= 0.8) return "landscape";
  return "square";
}

/**
 * How a project is best shown: phone screens side by side when it has at least
 * two of them, otherwise its widest screenshots. Square images are usually app
 * icons or logos, so they are only a last resort.
 */
export function showcase(p: Project) {
  const all = projectImages(p);
  const guessPhone = p.category === "Mobile";
  const portraits = all.filter((src) => {
    const shape = shapeOf(src);
    return shape === "portrait" || (shape === "unknown" && guessPhone);
  });
  if (portraits.length >= 2) return { kind: "phones" as const, images: portraits };
  const wide = all.filter((src) => {
    const shape = shapeOf(src);
    return shape === "landscape" || (shape === "unknown" && !guessPhone);
  });
  if (wide.length) return { kind: "wide" as const, images: wide };
  return { kind: "wide" as const, images: all };
}

/** Arabic text when the page is Arabic and it exists, else English. */
export const pick = (ar: boolean, en = "", arValue = "") => (ar && arValue.trim() ? arValue : en);

const compact = (s: string) => s.toLowerCase().replace(/[\s\-_.]+/g, "");

/** A review written by someone at the client a project was built for. */
export function reviewFor(p: Project, reviews: Testimonial[]) {
  const names = [p.title, p.titleAr].filter(Boolean).map(compact);
  return reviews.find((r) =>
    [r.company, r.companyAr].some((c) => c && names.includes(compact(c))),
  );
}

