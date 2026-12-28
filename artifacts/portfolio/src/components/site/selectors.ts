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

/** Phone screens for the hero, taken in turns across projects so neighbours differ. */
export function heroPhones(projects: Project[], perProject = 3, max = 15) {
  const lists = projects.map((p) =>
    projectImages(p)
      // Only screenshots shipped with the site: several database images are store
      // graphics that already contain a phone, which looks wrong inside the frame.
      .filter((s) => s.startsWith("/projects/") && shapeOf(s) === "portrait")
      .slice(0, perProject)
      .map((src) => ({ src, alt: p.title })),
  );
  const phones: { src: string; alt: string }[] = [];
  for (let round = 0; round < perProject; round++) {
    for (const list of lists) if (list[round]) phones.push(list[round]);
  }
  return phones.slice(0, max);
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

/** Ahmad's pick for phones, in his order; the rest are one tap away on /projects. */
const PHONE_PICKS = [
  ["tibyan", "تبيان", "تِبيان"],
  ["sande", "sandi", "ساندي"],
  ["tigre", "تيغري"],
  ["vivafone", "فيفافون", "فيفا"],
  ["sanad-web"],
  ["wajhni-app"],
  ["maksab", "مكسب"],
];
export function phonePicks(projects: Project[]) {
  const key = (p: Project) => [p.slug, p.title, p.titleAr].filter(Boolean).join(" ").toLowerCase().replace(/\s+/g, "");
  return PHONE_PICKS.map((names) => projects.find((p) => names.some((n) => key(p).includes(n.replace(/\s+/g, ""))))).filter(
    (p, i, all): p is Project => Boolean(p) && all.indexOf(p) === i,
  );
}
