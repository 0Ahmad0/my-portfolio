import type { Experience as Job } from "@/contexts/portfolio-data";
import { formatPeriod, pick } from "@/lib/projects";
import { useSite } from "./useSite";

export default function Experience({ jobs }: { jobs: Job[] }) {
  const { t, ar } = useSite();
  if (!jobs.length) return null;
  return (
    <section id="experience" className="wrap py-16 sm:py-20">
      <h2 data-reveal className="display mb-9 text-[clamp(30px,3.8vw,50px)]">{t.experienceTitle}</h2>
      <ol className="border-b border-line">
        {jobs.map((job) => {
          const lines = pick(ar, job.description, job.descriptionAr)
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean);
          return (
            <li key={job.id} data-reveal className="grid gap-x-10 gap-y-2 border-t border-line py-7 md:grid-cols-[200px_minmax(0,1fr)]">
              <p className="ledger pt-1">
                <bdi dir={ar ? "rtl" : "ltr"}>{formatPeriod(job.period, ar)}</bdi>
              </p>
              <div className="min-w-0">
                <h3 className="text-[clamp(19px,1.7vw,22px)] leading-[1.5] font-semibold">
                  <bdi>{pick(ar, job.role, job.roleAr)}</bdi> <span className="text-fg-3">·</span> <bdi>{job.company}</bdi>
                </h3>
                {lines.length > 1 ? (
                  <ul className="mt-2 space-y-1 text-[16px] leading-[1.8] text-fg-2">
                    {lines.map((line) => (
                      <li key={line} className="relative ps-5 before:absolute before:start-0 before:top-[0.85em] before:h-px before:w-2.5 before:bg-fg-3">
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[16px] leading-[1.8] text-fg-2">{lines[0]}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
