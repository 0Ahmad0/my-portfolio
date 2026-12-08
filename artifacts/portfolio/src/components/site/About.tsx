import { useRef } from "react";
import { LazyMotion, domAnimation, m, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { Certificate, Education } from "@/contexts/portfolio-data";
import { pick } from "@/lib/projects";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useSite } from "./useSite";

export default function About({ education, certificates }: { education: Education[]; certificates: Certificate[] }) {
  const { t, ar, personalInfo } = useSite();
  const reduced = useReducedMotion();
  const photo = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: photo, offset: ["start end", "end start"] });
  // The image is drawn 12% larger (see .portrait-img) so the drift never shows an edge.
  const drift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const name = ar ? personalInfo.nameAr || personalInfo.name : personalInfo.name;
  const bio = pick(ar, personalInfo.bio, personalInfo.bioAr);
  const certs = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section id="about" className="wrap grid items-start gap-x-16 gap-y-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
      {personalInfo.avatarUrl && (
        <figure ref={photo} data-reveal="photo" className="portrait relative isolate overflow-hidden rounded-[28px] bg-forest lg:sticky lg:top-8">
          <LazyMotion features={domAnimation} strict>
            <m.div style={reduced ? undefined : { y: drift }} className="will-change-transform">
              <ResponsiveImage
                src={personalInfo.avatarUrl}
                alt={t.portraitAlt}
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="portrait-img aspect-[4/5] w-full object-cover object-[50%_22%]"
              />
            </m.div>
          </LazyMotion>
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 pt-20 pb-6 text-[#edebe4] sm:px-8 sm:pb-8">
            <span className="display block text-[clamp(26px,3vw,40px)]">{name}</span>
            <span className="ledger mt-1 block !text-[#c9cbc3]">{t.eyebrow.slice(0, 2).join(" · ")}</span>
          </figcaption>
        </figure>
      )}
      <div className="flex min-w-0 flex-col gap-10">
        <div>
          <h2 data-reveal className="display mb-7 text-[clamp(30px,3.8vw,50px)]">{t.aboutTitle}</h2>
          <div data-reveal className="space-y-5 text-[clamp(17px,1.6vw,20px)] leading-[1.95] text-fg-2">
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
