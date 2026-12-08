import { ArrowUpRight } from "lucide-react";
import type { Certificate, Education } from "@/contexts/portfolio-data";
import { pick } from "@/lib/projects";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useSite } from "./useSite";

export default function About({ education, certificates }: { education: Education[]; certificates: Certificate[] }) {
  const { t, ar, personalInfo } = useSite();
  const bio = pick(ar, personalInfo.bio, personalInfo.bioAr);
  const certs = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section id="about" className="wrap grid gap-x-16 gap-y-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h2 data-reveal className="display mb-7 text-[clamp(30px,3.8vw,50px)]">{t.aboutTitle}</h2>
        <div className="flex flex-col gap-7 sm:flex-row sm:items-start">
          {personalInfo.avatarUrl && (
            <ResponsiveImage
              src={personalInfo.avatarUrl}
              alt={t.portraitAlt}
              sizes="176px"
              data-reveal="photo"
              className="aspect-[4/5] w-36 shrink-0 rounded-2xl object-cover object-top grayscale-[15%] sm:w-44"
            />
          )}
          <div data-reveal className="min-w-0 space-y-5 text-[clamp(17px,1.5vw,19px)] leading-[1.95] text-fg-2">
            {bio
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((para) => (
                <p key={para} className="lead">
                  {para.trim()}
                </p>
              ))}
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-9 lg:pt-[calc(clamp(30px,3.8vw,50px)*1.28+28px)]">
        {education.length > 0 && (
          <div data-reveal>
            <p className="ledger mb-3">{t.education}</p>
            {education.map((e) => (
              <div key={e.id} className="border-t border-line py-4">
                <p className="text-[18px] font-semibold leading-relaxed">{pick(ar, e.degree, e.degreeAr)}</p>
                <p className="text-fg-2">
                  {pick(ar, e.institution, e.institutionAr)} · <bdi dir="ltr">{e.period}</bdi>
                </p>
              </div>
            ))}
          </div>
        )}
        {certs.length > 0 && (
          <div data-reveal>
            <p className="ledger mb-3">{t.certificates}</p>
            <ul>
              {certs.map((c) => {
                const body = (
                  <>
                    <span className="min-w-0">
                      <span className="block leading-relaxed">{pick(ar, c.title, c.titleAr)}</span>
                      <span className="ledger block">
                        {pick(ar, c.issuer, c.issuerAr)} · <bdi dir="ltr">{c.date}</bdi>
                      </span>
                    </span>
                    {c.credentialUrl && c.credentialUrl !== "#" && (
                      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-fg-3 transition-colors group-hover:text-mint rtl:-scale-x-100" strokeWidth={1.5} />
                    )}
                  </>
                );
                return (
                  <li key={c.id} className="border-t border-line last:border-b">
                    {c.credentialUrl && c.credentialUrl !== "#" ? (
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${pick(ar, c.title, c.titleAr)}: ${t.viewCertificate}`}
                        className="group flex min-h-14 items-center justify-between gap-4 py-3 text-fg no-underline"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex min-h-14 items-center justify-between gap-4 py-3">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
