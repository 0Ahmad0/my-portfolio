import { useEffect, useMemo } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/contexts/portfolio-data";
import { descriptionBlocks, isInProgress, pick, projectHref, projectImages, projectSlug, reviewFor, shapeOf, showcase, summary } from "@/lib/projects";
import SiteHeader from "@/components/site/SiteHeader";
import Closing from "@/components/site/Closing";
import Shot from "@/components/site/Shot";
import Loader from "@/components/Loader";
import { useSite } from "@/components/site/useSite";

export default function ProjectPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { t, ar, isLoading, projects, siteTestimonials } = useSite();
  const published = useMemo(() => projects.filter((p) => p.isPublished), [projects]);
  const index = published.findIndex((p) => projectSlug(p) === slug);
  const project = published[index];

  useEffect(() => {
    if (project) document.title = `${pick(ar, project.title, project.titleAr)} · ${ar ? "أحمد الحريري" : "Ahmad Alhariri"}`;
  }, [project, ar]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="site min-h-[100dvh]">
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <SiteHeader onHome={false} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {project ? (
          <Case project={project} next={published[(index + 1) % published.length]} review={reviewFor(project, siteTestimonials)} />
        ) : isLoading ? (
          <div className="grid min-h-[60vh] place-items-center">
            <Loader />
          </div>
        ) : (
          <section className="wrap py-28">
            <h1 className="display text-[clamp(34px,5vw,60px)]">{t.notFoundTitle}</h1>
            <p className="mt-4 text-lg text-fg-2">{t.notFoundBody}</p>
            <Link href="/#work" className="btn btn-primary mt-8">
              {t.allWork}
            </Link>
          </section>
        )}
      </main>
      <Closing />
    </div>
  );
}

function Case({ project, next, review }: { project: Project; next?: Project; review?: ReturnType<typeof reviewFor> }) {
  const { t, ar } = useSite();
  const title = pick(ar, project.title, project.titleAr);
  const description = pick(ar, project.description, project.descriptionAr);
  const blocks = descriptionBlocks(description);
  const lead = showcase(project);
  const leadImage = lead.kind === "wide" ? lead.images[0] : undefined;
  // Every screenshot except the lead one and app icons, in the order they were added.
  const gallery = projectImages(project).filter((src) => src !== leadImage && shapeOf(src) !== "square");
  const phones = gallery.filter((src) => shapeOf(src) === "portrait" || (shapeOf(src) === "unknown" && project.category === "Mobile"));
  const wides = gallery.filter((src) => !phones.includes(src));
  const role = pick(ar, project.role, project.roleAr);
  const problem = pick(ar, project.problem, project.problemAr);
  const decision = pick(ar, project.decision, project.decisionAr);
  const wip = isInProgress(project);
  const Back = ar ? ArrowRight : ArrowLeft;

  const links = [
    project.liveUrl && { href: project.liveUrl, label: t.visitLive, Icon: ExternalLink },
    project.iosUrl && { href: project.iosUrl, label: t.appStore, Icon: ExternalLink },
    project.androidUrl && { href: project.androidUrl, label: t.googlePlay, Icon: ExternalLink },
    project.githubUrl && { href: project.githubUrl.replace(/\.git$/, ""), label: t.sourceCode, Icon: Github },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof ExternalLink }[];

  // Story sections, each followed by the next wide screenshot so images sit near the text.
  const story = [
    problem && { heading: t.problem, body: problem },
    role && { heading: t.myRole, body: role },
    decision && { heading: t.keyDecision, body: decision },
  ].filter(Boolean) as { heading: string; body: string }[];
  const wideQueue = [...wides];

  return (
    <article>
      <header className="wrap pt-6 sm:pt-10">
        <Link href="/#work" className="ledger inline-flex min-h-11 items-center gap-2 !text-fg-2 no-underline hover:!text-mint">
          <Back className="size-4" strokeWidth={1.75} aria-hidden="true" />
          {t.allWork}
        </Link>
        <div className="mt-6 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
          <div className="min-w-0">
            <p className="ledger mb-3 flex flex-wrap items-center gap-3">
              {t.project} · {t.platforms[project.category] ?? project.category}
              {wip && <span className="badge-wip">{t.wipBadge}</span>}
            </p>
            <h1 className="display text-[clamp(40px,6.4vw,92px)]">{title}</h1>
            <p className="lead mt-5 max-w-[38em] text-[clamp(17px,1.6vw,21px)] leading-[1.85] text-fg-2">{summary(description)}</p>
          </div>
          <div className="min-w-0">
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 border-t border-line pt-5 text-[15px] leading-relaxed">
              {role && (
                <>
                  <dt className="text-fg-3">{t.role}</dt>
                  <dd>{role}</dd>
                </>
              )}
              <dt className="text-fg-3">{t.platform}</dt>
              <dd>{t.platforms[project.category] ?? project.category}</dd>
              <dt className="text-fg-3">{t.stack}</dt>
              <dd>
                <span className="stack leading-relaxed">{project.tags.join(" · ")}</span>
              </dd>
            </dl>
            {links.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {links.map(({ href, label, Icon }, i) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer" className={`btn min-h-12 px-5 text-[15px] ${i === 0 ? "btn-primary" : "btn-ghost"}`}>
                      {label}
                      <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      <div className="wrap mt-12 sm:mt-16">
        {leadImage ? (
          <Shot src={leadImage} alt={t.imageOf(title, 1)} sizes="(min-width: 1320px) 1224px, 92vw" className="shot crop-sm" priority />
        ) : phones.length >= 2 ? (
          <PhoneRow images={phones.slice(0, 3)} title={title} priority />
        ) : (
          <div className="grid aspect-[16/7] min-h-[220px] place-items-center overflow-hidden rounded-[18px] bg-forest px-6 text-center">
            <p data-word={title} className="deco-word display max-w-full min-w-0 text-[clamp(40px,10vw,140px)] text-forest-2" aria-hidden="true" />
          </div>
        )}
        {wip && <p className="mt-6 max-w-[40em] text-[16px] leading-[1.8] text-fg-3">{t.wipNote}</p>}
      </div>

      {story.map((s) => {
        const image = wideQueue.shift();
        return (
          <section key={s.heading} className="wrap mt-16 grid gap-x-14 gap-y-6 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <h2 className="display text-[clamp(26px,2.8vw,38px)]">{s.heading}</h2>
            <div className="min-w-0">
              <p className="lead text-[clamp(17px,1.5vw,20px)] leading-[1.9] whitespace-pre-line text-fg-2">{s.body}</p>
              {image && (
                <div className="mt-10">
                  <Shot src={image} alt={`${title}: ${s.heading}`} sizes="(min-width: 1024px) 740px, 92vw" className="shot crop-sm" />
                </div>
              )}
            </div>
          </section>
        );
      })}

      {blocks.length > 1 && (
        <section className="wrap mt-16 grid gap-x-14 gap-y-6 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <h2 className="display text-[clamp(26px,2.8vw,38px)]">{t.about}</h2>
          <div className="min-w-0 space-y-6 text-[clamp(16px,1.4vw,18px)] leading-[1.9] text-fg-2">
            {blocks.slice(1).map((b, i) =>
              "items" in b && b.items ? (
                <div key={i}>
                  {b.heading && <p className="mb-3 font-semibold text-fg">{b.heading.replace(/:$/, "")}</p>}
                  <ul className="space-y-2">
                    {b.items.map((item) => (
                      <li key={item} className="relative ps-6 before:absolute before:start-0 before:top-[0.9em] before:h-px before:w-3 before:bg-mint">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p key={i} className="lead">
                  {"text" in b ? b.text : ""}
                </p>
              ),
            )}
          </div>
        </section>
      )}

      {(phones.length > (leadImage ? 0 : 3) || wideQueue.length > 0) && (
        <section className="mt-20 sm:mt-24" aria-labelledby="gallery">
          <h2 id="gallery" className="wrap ledger mb-6">
            {t.gallery}
          </h2>
          {phones.length > (leadImage ? 0 : 3) && (
            <div className="wrap">
              <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
                {phones.slice(leadImage ? 0 : 3).map((src, i) => (
                  <li key={src} className="w-[62%] shrink-0 snap-center sm:w-auto">
                    <Shot src={src} alt={t.imageOf(title, i + 2)} sizes="(min-width: 1024px) 290px, (min-width: 640px) 30vw, 62vw" className="phone" fallbackAspect="9 / 19.5" badge={false} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          {wideQueue.length > 0 && (
            <div className={`wrap mt-8 grid gap-6 md:grid-cols-2 ${wideQueue.length % 2 ? "md:[&>*:first-child]:col-span-2" : ""}`}>
              {wideQueue.map((src, i) => (
                <div key={src}>
                  <Shot src={src} alt={t.imageOf(title, i + 2)} sizes="(min-width: 1320px) 1224px, (min-width: 768px) 92vw, 92vw" className="shot" />
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {review && (
        <figure className="wrap mt-20 sm:mt-24">
          <div className="border-s-2 border-mint ps-6 sm:ps-8">
            <blockquote className="font-display text-[clamp(22px,2.6vw,34px)] leading-[1.6] font-medium">
              «{pick(ar, review.text, review.textAr).trim()}»
            </blockquote>
            <figcaption className="mt-4 text-fg-3">
              {pick(ar, review.name, review.nameAr)} · {pick(ar, review.role, review.roleAr)}
            </figcaption>
          </div>
        </figure>
      )}

      {next && next !== project && (
        <nav aria-label={t.nextProject} className="wrap mt-24 mb-20 sm:mt-28">
          <Link href={projectHref(next)} className="wip-row group flex items-end justify-between gap-6 border-t border-line pt-8 text-fg no-underline">
            <span className="min-w-0">
              <span className="ledger block">{t.nextProject}</span>
              <span className="display mt-2 block text-[clamp(32px,5vw,64px)] transition-colors group-hover:text-mint">
                {pick(ar, next.title, next.titleAr)}
              </span>
            </span>
            <ArrowRight aria-hidden="true" className="row-arrow mb-4 size-8 shrink-0 flip-rtl" strokeWidth={1.5} />
          </Link>
        </nav>
      )}
    </article>
  );
}

function PhoneRow({ images, title, priority }: { images: string[]; title: string; priority?: boolean }) {
  const { t } = useSite();
  return (
    <div className="flex items-start justify-center gap-[clamp(12px,3vw,40px)] rounded-[18px] bg-ink-1 px-4 py-10 sm:py-14">
      {images.map((src, i) => (
        <div key={src} className="w-[min(30%,260px)]" style={{ marginTop: i === 1 ? 0 : "6%" }}>
          <Shot src={src} alt={t.imageOf(title, i + 1)} sizes="(min-width: 1024px) 260px, 30vw" className="phone" fallbackAspect="9 / 19.5" priority={priority && i === 1} badge={false} />
        </div>
      ))}
    </div>
  );
}
