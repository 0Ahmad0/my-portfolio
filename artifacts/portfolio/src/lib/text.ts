import type { Experience } from "../contexts/portfolio-data.ts";

/* Pure text helpers, kept free of Vite-only imports so node tests can load them. */

export function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MONTHS_AR = ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"];

/** "May 2026" -> 2026.05; "Present" -> Infinity. Used to sort newest first. */
function periodPoint(part: string | undefined) {
  if (!part) return 0;
  if (/present|now|current|الآن|حالي/i.test(part)) return Infinity;
  const year = Number(part.match(/\d{4}/)?.[0] ?? 0);
  const month = MONTHS.findIndex((m) => part.toLowerCase().includes(m));
  return year + (month + 1) / 100;
}

export function sortExperience(items: Experience[]) {
  const key = (e: Experience) => {
    const [start, end] = e.period.split(/\s+[-–—]\s+/);
    return { end: periodPoint(end ?? start), start: periodPoint(start) };
  };
  return [...items].sort((a, b) => {
    const ka = key(a);
    const kb = key(b);
    return kb.end - ka.end || kb.start - ka.start;
  });
}

/** Periods are stored in English; show them in the page language. */
export function formatPeriod(period: string, ar: boolean) {
  if (!ar) return period;
  return period
    .replace(/present/i, "الآن")
    .replace(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/gi, (m) =>
      MONTHS_AR[MONTHS.indexOf(m.slice(0, 3).toLowerCase())],
    );
}

/** Splits a stored description into paragraphs and bullet lists. */
export function descriptionBlocks(text: string) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const bullets = lines.filter((l) => /^[•\-*]\s*/.test(l));
      if (bullets.length && bullets.length >= lines.length - 1) {
        const heading = lines.length > bullets.length ? lines[0] : undefined;
        return { heading, items: bullets.map((l) => l.replace(/^[•\-*]\s*/, "")) };
      }
      return { text: lines.join(" ") };
    });
}

/** First paragraph, used as a one-line summary. */
export const summary = (text: string) => descriptionBlocks(text).find((b) => b.text)?.text ?? "";
