import { useEffect, useMemo } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/contexts/portfolio-data";
import { isInProgress, pick, projectHref, projectImages, shapeOf, summary } from "@/lib/projects";
import SiteHeader from "@/components/site/SiteHeader";
import Closing from "@/components/site/Closing";
import ResponsiveImage from "@/components/ResponsiveImage";
import Loader from "@/components/Loader";
import Stack from "@/components/site/Stack";
import { useSite } from "@/components/site/useSite";
import { arrangeProjects } from "@/components/site/selectors";

/** Every published project as a card, live work first, then what is in progress. */
export default function AllProjects() {
  const { t, ar, isLoading, siteProjects } = useSite();
  const { live, inProgress } = useMemo(() => arrangeProjects(siteProjects), [siteProjects]);
  const Back = ar ? ArrowRight : ArrowLeft;

  useEffect(() => {
    document.title = `${t.allProjectsTitle} · ${ar ? "أحمد الحريري" : "Ahmad Alhariri"}`;
    window.scrollTo(0, 0);
  }, [t, ar]);

  return (
    <div className="site min-h-[100dvh]">
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <SiteHeader onHome={false} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <header className="wrap pt-6 sm:pt-10">
          <Link href="/#work" className="ledger inline-flex min-h-11 items-center gap-2 !text-fg-2 no-underline hover:!text-mint">
            <Back className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {t.allWork}
          </Link>
          <h1 className="display mt-6 text-[clamp(40px,6.4vw,92px)]">{t.allProjectsTitle}</h1>
          <p className="lead mt-4 text-[clamp(17px,1.6vw,21px)] text-fg-2">{t.allProjectsLead(live.length)}</p>
        </header>
        {isLoading && !siteProjects.length ? (
          <div className="grid min-h-[40vh] place-items-center">
            <Loader />
          </div>
        ) : (
          <div className="wrap mt-10 pb-24">
            <Grid projects={live} />
            {inProgress.length > 0 && (
              <>
                <h2 className="display mt-20 mb-8 text-[clamp(28px,3.6vw,46px)]">{t.wipTitle}</h2>
                <Grid projects={inProgress} />
              </>
            )}
          </div>
        )}
      </main>
      <Closing />
    </div>
  );
}

function Grid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <Card key={p.id} project={p} />
      ))}
    </ul>
  );
}

function Card({ project }: { project: Project }) {
  const { t, ar } = useSite();
  const title = pick(ar, project.title, project.titleAr);
  const images = projectImages(project);
  // A wide screenshot fills the card; a phone screen sits at the top of it.
  const cover = images.find((s) => shapeOf(s) === "landscape") ?? images[0];
  const tall = cover && shapeOf(cover) === "portrait";
  return (
    <li className="min-w-0">
      <Link
        href={projectHref(project)}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-ink-2 text-fg no-underline transition-colors hover:border-mint/60"
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-ink">
          {cover && (
            <ResponsiveImage
              src={cover}
              alt=""
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw"
              className={`size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${tall ? "object-top" : ""}`}
            />
          )}
        </span>
        <span className="flex flex-1 flex-col gap-2 p-5">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="display text-[24px] leading-snug" dir="auto">
              {title}
            </span>
            {isInProgress(project) && <span className="badge-wip">{t.wipBadge}</span>}
          </span>
          <span className="line-clamp-2 text-[15px] leading-relaxed text-fg-2">{summary(pick(ar, project.description, project.descriptionAr))}</span>
          <span className="ledger mt-auto pt-2">
            <Stack tags={project.tags.slice(0, 3)} />
          </span>
        </span>
      </Link>
    </li>
  );
}
