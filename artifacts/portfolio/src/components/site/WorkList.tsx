import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/contexts/portfolio-data";
import { isInProgress, pick, projectHref, summary } from "@/lib/projects";
import { useSite } from "./useSite";
import Stack from "./Stack";

/** Ledger-style rows: name, one line on what it is, stack. */
export default function WorkList({ title, meta, projects }: { title: string; meta?: string; projects: Project[] }) {
  const { t, ar } = useSite();
  if (!projects.length) return null;
  return (
    <section className="wrap relative pt-24 pb-10 sm:pt-28">
      <div data-reveal className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 className="display text-[clamp(30px,3.8vw,50px)]">{title}</h2>
        {meta && <p className="ledger">{meta}</p>}
      </div>
      <ul className="border-b border-line">
        {projects.map((p) => (
          <li key={p.id} data-reveal className="border-t border-line">
            <Link
              href={projectHref(p)}
              className="wip-row grid items-center gap-x-6 gap-y-1 py-5 text-fg no-underline sm:py-6 grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,0.7fr)_32px]"
            >
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="display text-[clamp(24px,2.5vw,34px)] leading-snug" dir="auto">
                  {pick(ar, p.title, p.titleAr)}
                </span>
                {isInProgress(p) && <span className="badge-wip">{t.wipBadge}</span>}
              </span>
              <span className="col-span-2 row-start-2 line-clamp-2 text-[15px] leading-relaxed text-fg-2 md:col-span-1 md:row-start-auto md:text-base">
                {summary(pick(ar, p.description, p.descriptionAr))}
              </span>
              <span className="ledger col-start-2 row-start-1 text-end md:col-start-auto md:row-start-auto">
                <Stack tags={p.tags.slice(0, 2)} />
              </span>
              <ArrowRight aria-hidden="true" className="row-arrow hidden size-6 md:block flip-rtl" strokeWidth={1.5} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
