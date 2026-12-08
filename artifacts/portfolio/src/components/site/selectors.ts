import type { Project, Testimonial } from "@/contexts/portfolio-data";
import { isInProgress, projectImages, reviewFor, shapeOf, showcase } from "@/lib/projects";

/** Splits the public project list into the homepage's sections. */
export function arrangeProjects(projects: Project[]) {
  const published = projects.filter((p) => p.isPublished);
  const live = published.filter((p) => !isInProgress(p));
  const inProgress = published.filter(isInProgress);
  const featured = live.find((p) => p.isFeatured) ?? live.find((p) => p.isPinned) ?? live[0];
  const rest = live.filter((p) => p !== featured);
  // A project gets a full panel only with real screenshots; the rest are listed.
  const panels = rest.filter((p) => showcase(p).images.some((src) => shapeOf(src) !== "square"));
  const listed = rest.filter((p) => !panels.includes(p));
  return { live, featured, panels, listed, inProgress };
}

/** One real phone screen from each of three different apps, for the hero. */
export function heroPhones(projects: Project[]) {
  const phones: { src: string; alt: string }[] = [];
  for (const p of projects) {
    const src = projectImages(p).find((s) => shapeOf(s) === "portrait");
    if (src) phones.push({ src, alt: p.title });
    if (phones.length === 3) break;
  }
  return phones;
}

export function averageRating(reviews: Testimonial[]) {
  if (!reviews.length) return "0";
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return (Math.round(avg * 10) / 10).toFixed(1).replace(/\.0$/, "");
}

/** Short, top-rated reviews not already quoted next to a project. */
export function highlightReviews(reviews: Testimonial[], used: Testimonial[], ar: boolean, count = 2) {
  const length = (r: Testimonial) => (ar ? r.textAr || r.text : r.text).trim().length;
  return reviews
    .filter((r) => !used.includes(r) && r.rating === 5 && length(r) >= 60 && length(r) <= 300)
    .slice(0, count);
}

export { reviewFor };
