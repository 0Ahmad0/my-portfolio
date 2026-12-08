import { useRef } from "react";
import { Link } from "wouter";
import { LazyMotion, domAnimation, m, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/contexts/portfolio-data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pick, projectHref, showcase, summary } from "@/lib/projects";
import Shot from "./Shot";
import PhoneRow from "./PhoneRow";
import Stack from "./Stack";
import { useSite } from "./useSite";

export default function Featured({ project, index, total }: { project: Project; index: number; total: number }) {
  const { t, ar } = useSite();
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pass } = useScroll({ target: section, offset: ["start end", "end start"] });
  const { scrollYProgress: arrive } = useScroll({ target: frame, offset: ["start end", "center center"] });
  const wordX = useTransform(pass, [0, 1], ["-14%", "10%"]);
  const scale = useTransform(arrive, [0, 1], [0.86, 1]);

  const title = pick(ar, project.title, project.titleAr);
  const shortTitle = title.split(/\s+[—–-]\s+/)[0];
  const show = showcase(project);
  const lead = show.images[0];
  const role = pick(ar, project.role, project.roleAr);

  return (
    <LazyMotion features={domAnimation} strict>
      <section ref={section} className="on-dark relative overflow-hidden bg-forest pt-16 pb-20 text-fg sm:pt-20 sm:pb-24">
        <m.p
          aria-hidden="true"
          style={reduced ? undefined : { x: wordX }}
          data-word={`${shortTitle} · ${shortTitle}`}
          className="deco-word display pointer-events-none select-none text-center text-[clamp(110px,21vw,300px)] leading-[1.1] whitespace-nowrap text-forest-2"
        />
        <div className="wrap relative -mt-[clamp(60px,10vw,150px)]">
          {lead && (
            <m.div ref={frame} style={reduced ? undefined : { scale }} className="origin-top will-change-transform">
              {show.kind === "phones" ? (
                <PhoneRow images={show.images.slice(0, 3)} title={title} className="bg-forest-2" />
              ) : (
                <Shot
                  src={lead}
                  alt={title}
                  sizes="(min-width: 1320px) 1224px, 92vw"
                  className="shot crop-sm shadow-[0_50px_100px_rgba(0,0,0,0.4)]"
                />
              )}
            </m.div>
          )}
          <div className="mt-10 grid items-end gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <p className="ledger mb-2 !text-forest-3">
                <bdi dir="ltr">{String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}</bdi> — {t.featured}
              </p>
              <h2 className="display mb-3 text-[clamp(40px,5vw,64px)]">{title}</h2>
              <p className="lead line-clamp-4 text-[clamp(16px,1.45vw,19px)] leading-[1.85] text-forest-fg">
                {summary(pick(ar, project.description, project.descriptionAr))}
              </p>
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1 text-[15px] leading-loose text-forest-fg">
              {role && (
                <>
                  <dt className="text-forest-3">{t.role}</dt>
                  <dd>{role}</dd>
                </>
              )}
              <dt className="text-forest-3">{t.platform}</dt>
              <dd>{t.platforms[project.category] ?? project.category}</dd>
              <dt className="text-forest-3">{t.stack}</dt>
              <dd>
                <Stack tags={project.tags.slice(0, 5)} />
              </dd>
            </dl>
            <Link href={projectHref(project)} className="btn btn-light justify-self-start">
              {t.caseStudy}
              <ArrowRight className="nudge flip-rtl size-[18px]" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
