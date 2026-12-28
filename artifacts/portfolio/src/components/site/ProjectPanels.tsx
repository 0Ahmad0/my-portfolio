import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { LazyMotion, domAnimation, m, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project, Testimonial } from "@/contexts/portfolio-data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pick, projectHref, showcase, summary } from "@/lib/projects";
import Shot from "./Shot";
import { useSite } from "./useSite";
import Stack from "./Stack";

/* Panel grounds rotate so each project reads as its own sheet: dark, paper, warm dark. */
const GROUNDS = [
  { bg: "#141613", fg: "var(--color-fg)", muted: "var(--color-fg-2)", meta: "var(--color-fg-3)", light: false },
  { bg: "#EDEBE4", fg: "#141613", muted: "#3F423C", meta: "#55584F", light: true },
  { bg: "#1A1712", fg: "var(--color-fg)", muted: "var(--color-fg-2)", meta: "var(--color-fg-3)", light: false },
];

type PanelsProps = {
  projects: Project[];
  reviewFor: (p: Project) => Testimonial | undefined;
  /** Ledger number of the first panel (the featured project is 01). */
  startIndex: number;
  total: number;
};

/**
 * Full-screen project sheets that stack: each one sticks to the top while the
 * next slides over it, and the one underneath recedes. Only transform and
 * opacity change during scroll.
 */
export default function ProjectPanels({ projects, reviewFor, startIndex, total }: PanelsProps) {
  // Scroll-linked motion jitters on phones (the address bar resizes the page mid-scroll), so touch screens get the plain stack.
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const reduced = useReducedMotion() || touch;
  const sentinels = useRef<(HTMLDivElement | null)[]>([]);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const [bounds, setBounds] = useState<{ top: number; height: number }[]>([]);
  const { scrollY } = useScroll();

  // Sticky elements report their stuck position, so measure the in-flow
  // marker placed right before each panel instead.
  useLayoutEffect(() => {
    const measure = () =>
      setBounds(
        sentinels.current.map((s, i) => ({
          top: (s?.getBoundingClientRect().top ?? 0) + window.scrollY,
          height: panels.current[i]?.offsetHeight ?? 1,
        })),
      );
    measure();
    const observer = new ResizeObserver(measure);
    panels.current.forEach((p) => p && observer.observe(p));
    window.addEventListener("resize", measure);
    // Fonts and lazy images above can shift the panels after first paint.
    document.fonts?.ready.then(measure);
    const late = window.setTimeout(measure, 1500);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(late);
    };
  }, [projects.length]);

  return (
    <LazyMotion features={domAnimation} strict>
      <div>
        {projects.map((project, i) => (
          <div key={project.id} className="contents">
            <div ref={(el) => void (sentinels.current[i] = el)} aria-hidden="true" />
            <Panel
              project={project}
              review={reviewFor(project)}
              index={startIndex + i}
              total={total}
              ground={GROUNDS[i % GROUNDS.length]}
              panelRef={(el) => void (panels.current[i] = el)}
              scrollY={scrollY}
              bound={bounds[i]}
              last={i === projects.length - 1}
              reduced={reduced}
            />
          </div>
        ))}
      </div>
    </LazyMotion>
  );
}

const SPRING = { stiffness: 120, damping: 26, mass: 0.6 };

/** Screens rise into place as their sheet slides in: the middle one first, the outer ones fanned and later. */
function RisingPhone({ enter, order, reduced, wide, children }: { enter: MotionValue<number>; order: number; reduced: boolean; wide?: boolean; children: ReactNode }) {
  const side = order === 0 ? 1 : order === 2 ? -1 : 0;
  const y = useTransform(enter, [0, 1], [order === 1 ? 90 : 150, 0]);
  const rotate = useTransform(enter, [0, 1], [side * 7, 0]);
  return (
    <m.div
      className={wide ? "w-full" : "panel-phone"}
      style={{ marginTop: order === 1 ? 0 : "8%", ...(reduced ? null : { y, rotate }) }}
    >
      {children}
    </m.div>
  );
}

type PanelProps = {
  project: Project;
  review?: Testimonial;
  index: number;
  total: number;
  ground: (typeof GROUNDS)[number];
  panelRef: (el: HTMLElement | null) => void;
  scrollY: MotionValue<number>;
  bound?: { top: number; height: number };
  last: boolean;
  reduced: boolean;
};

function Panel({ project, review, index, total, ground, panelRef, scrollY, bound, last, reduced }: PanelProps) {
  const { t, ar } = useSite();
  const progress = useTransform(scrollY, (y) => {
    if (!bound || last) return 0;
    return Math.min(1, Math.max(0, (y - bound.top) / bound.height));
  });
  // A spring trails the scroll a little, so the sheets ease instead of tracking every wheel tick.
  const eased = useSpring(progress, SPRING);
  const scale = useTransform(eased, [0, 1], [1, 0.92]);
  const shade = useTransform(eased, [0, 1], [0, 0.62]);
  // 0 while the sheet is a screen below, 1 once it covers the screen.
  const enter = useSpring(
    useTransform(scrollY, (y) => {
      if (!bound) return 1;
      const h = window.innerHeight;
      return Math.min(1, Math.max(0, (y - (bound.top - h)) / h));
    }),
    SPRING,
  );
  const copyY = useTransform(enter, [0, 1], [70, 0]);

  const title = pick(ar, project.title, project.titleAr);
  const { kind, images } = showcase(project);
  const quote = review && pick(ar, review.text, review.textAr);
  const live = project.liveUrl || project.androidUrl || project.iosUrl;
  const liveLabel = !project.liveUrl && project.androidUrl && !project.androidUrl.includes("play.google.com") ? t.downloadApp : t.visitLive;
  // Where scroll-linked motion is off (touch), each panel fades up as it arrives (useReveal).
  const reveal = reduced ? "" : undefined;

  return (
    <section ref={panelRef} className={`panel ${ground.light ? "" : "on-dark"}`} style={{ background: ground.bg, color: ground.fg }} aria-labelledby={`p-${project.id}`}>
      <m.div style={reduced ? undefined : { scale }} className="w-full origin-top py-8 will-change-transform sm:py-16">
        <div className="wrap grid items-center gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)]">
          <m.div style={reduced ? undefined : { y: copyY }} className="min-w-0" data-reveal={reveal}>
            <div className="ledger flex flex-wrap justify-between gap-x-4 gap-y-1" style={{ color: ground.meta }}>
              <bdi dir="ltr">
                {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </bdi>
              <Stack tags={project.tags.slice(0, 3)} />
            </div>
            <h2
              id={`p-${project.id}`}
              className={`display mt-3 mb-4 ${title.length > 18 ? "text-[clamp(30px,3.6vw,52px)]" : "text-[clamp(36px,5.2vw,80px)]"}`}
            >
              {title}
            </h2>
            <p className="lead line-clamp-3 max-w-[36em] text-[clamp(16px,1.4vw,19px)] leading-[1.8]" style={{ color: ground.muted }}>
              {summary(pick(ar, project.description, project.descriptionAr))}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={projectHref(project)} className={`btn ${ground.light ? "bg-[#141613] text-[#edebe4] hover:bg-black" : "btn-light"}`}>
                {t.projectDetails}
                <ArrowRight className="nudge flip-rtl size-[18px]" strokeWidth={2} aria-hidden="true" />
              </Link>
              {live && (
                <a href={live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold underline decoration-1 underline-offset-[6px]" style={{ color: ground.fg }}>
                  {liveLabel}
                  <ExternalLink className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
            {quote && review && (
              <figure className="mt-8 hidden border-s-2 border-mint ps-5 sm:block">
                <blockquote className="font-display text-[clamp(18px,1.6vw,22px)] leading-[1.6] font-medium">«{quote.trim()}»</blockquote>
                <figcaption className="mt-2 text-sm" style={{ color: ground.meta }}>
                  {pick(ar, review.name, review.nameAr)} · {pick(ar, review.role, review.roleAr)}
                </figcaption>
              </figure>
            )}
          </m.div>
          <div className="min-w-0">
            {kind === "phones" ? (
              <div className="flex items-start justify-center gap-[clamp(10px,2vw,22px)]">
                {images.slice(0, 3).map((src, i) => (
                  <RisingPhone key={src} enter={enter} order={i} reduced={reduced}>
                    <div data-reveal={reveal}>
                      <Shot src={src} alt={t.imageOf(title, i + 1)} sizes="(min-width: 1024px) 300px, 33vw" className="phone" fallbackAspect="9 / 19.5" badge={false} />
                    </div>
                  </RisingPhone>
                ))}
              </div>
            ) : (
              images[0] && (
                <RisingPhone enter={enter} order={1} reduced={reduced} wide>
                  <div data-reveal={reveal}>
                  <Shot
                    src={images[0]}
                    alt={t.imageOf(title, 1)}
                    sizes="(min-width: 1320px) 700px, (min-width: 1024px) 54vw, 92vw"
                    className="browser panel-wide"
                  />
                  </div>
                </RisingPhone>
              )
            )}
          </div>
        </div>
      </m.div>
      {!reduced && !last && (
        <m.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
      )}
    </section>
  );
}
