import { useEffect, useMemo, useSyncExternalStore } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { usePortfolio } from "@/contexts/PortfolioContext";
import { siteCopy } from "@/lib/site-copy";
import { sortExperience } from "@/lib/projects";
import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import Featured from "@/components/site/Featured";
import ProjectPanels from "@/components/site/ProjectPanels";
import WorkList from "@/components/site/WorkList";
import Reviews from "@/components/site/Reviews";
import Experience from "@/components/site/Experience";
import About from "@/components/site/About";
import Closing from "@/components/site/Closing";
import { useReveal } from "@/components/site/useReveal";
import { arrangeProjects, averageRating, heroPhones, highlightReviews, phonePicks, reviewFor } from "@/components/site/selectors";

const PHONE = "(max-width: 1023px)";
const onPhoneChange = (cb: () => void) => {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", cb);
  return () => media.removeEventListener("change", cb);
};
/** Phones show a short pick of projects and a link to all of them. */
const useIsPhone = () => useSyncExternalStore(onPhoneChange, () => window.matchMedia(PHONE).matches, () => false);

export default function Portfolio() {
  const { language, isLoading, siteProjects, siteTestimonials, experience, siteEducation, siteCertificates } = usePortfolio();
  const ar = language === "ar";
  const t = siteCopy[language];

  useEffect(() => {
    document.title = ar ? "أحمد الحريري · مهندس برمجيات، موبايل وويب وباك إند" : "Ahmad Alhariri · Software Engineer, Mobile, Web & Backend";
  }, [ar]);

  useEffect(() => {
    // Keep early anchor navigation aligned once the data-driven sections exist.
    if (!isLoading && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
  }, [isLoading]);

  useReveal([isLoading, language]);

  const { live, featured, panels, listed, inProgress } = useMemo(() => arrangeProjects(siteProjects), [siteProjects]);
  const reviewOf = (p: Parameters<typeof reviewFor>[0]) => reviewFor(p, siteTestimonials);
  const quoted = panels.map(reviewOf).filter((r): r is NonNullable<typeof r> => Boolean(r));
  const average = averageRating(siteTestimonials);
  const phone = useIsPhone();
  const picks = useMemo(() => phonePicks([...live, ...inProgress]), [live, inProgress]);
  const short = phone && picks.length > 0;
  const shown = short ? picks : panels;
  const lead = short ? undefined : featured;
  const total = (lead ? 1 : 0) + shown.length;
  const More = ar ? ArrowLeft : ArrowRight;

  return (
    <div className="site min-h-[100dvh]">
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero
          phones={heroPhones([...panels, ...live])}
          projectCount={live.length}
          reviewCount={siteTestimonials.length}
          averageRating={average}
        />
        <div id="work" className="mt-4">
          {lead && <Featured project={lead} index={1} total={total} />}
          <ProjectPanels projects={shown} reviewFor={reviewOf} startIndex={lead ? 2 : 1} total={total} />
        </div>
        <div className="relative z-10 bg-ink">
          {short ? (
            <div className="wrap pt-14 pb-4">
              <Link href="/projects" className="btn btn-primary w-full justify-center">
                {t.allProjects}
                <More className="size-[18px]" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <>
              <WorkList title={t.wipTitle} meta={t.wipCount(inProgress.length)} projects={inProgress} />
              {listed.length > 0 && <WorkList title={t.moreWork} projects={listed} />}
            </>
          )}
          <Reviews shown={highlightReviews(siteTestimonials, quoted, ar)} all={siteTestimonials} average={average} />
          <Experience jobs={sortExperience(experience)} />
          <About education={siteEducation} certificates={siteCertificates} />
        </div>
      </main>
      <Closing />
    </div>
  );
}
