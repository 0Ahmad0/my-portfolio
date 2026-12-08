import { ArrowDown } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useVisitorCount } from "@/hooks/use-visitor-count";
import Shot from "./Shot";
import { useSite } from "./useSite";

type HeroProps = {
  phones: { src: string; alt: string }[];
  projectCount: number;
  reviewCount: number;
  averageRating: string;
};

/** Phones fanned behind the headline: real screens from shipped apps. */
const FAN = [
  "absolute w-[46%] top-[12%] end-0 [--r:-8deg]",
  "absolute w-[52%] top-0 start-[24%] z-[2] [--r:0deg]",
  "absolute w-[46%] top-[15%] start-0 [--r:8deg]",
];

export default function Hero({ phones, projectCount, reviewCount, averageRating }: HeroProps) {
  const { t, personalInfo } = useSite();
  const { count: visitors } = useVisitorCount();
  return (
    <>
      <section className="wrap grid items-center gap-x-14 gap-y-10 pt-6 sm:pt-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:pt-12">
        <div className="min-w-0">
          <p className="ledger mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            {personalInfo.avatarUrl ? (
              <span className="relative me-1 inline-block shrink-0">
                <ResponsiveImage
                  src={personalInfo.avatarUrl}
                  alt=""
                  sizes="44px"
                  loading="eager"
                  className="size-11 rounded-full object-cover object-[50%_25%] ring-2 ring-mint/70 ring-offset-2 ring-offset-ink"
                />
                <span aria-hidden="true" className="absolute -end-0.5 bottom-0 size-3 rounded-full border-2 border-ink bg-mint" />
              </span>
            ) : (
              <span aria-hidden="true" className="inline-block size-2 rounded-full bg-mint" />
            )}
            {t.eyebrow.map((part, i) => (
              <span key={part} className="whitespace-nowrap">
                {i > 0 && <span aria-hidden="true" className="me-3 text-line-2 max-sm:hidden">/</span>}
                {part}
              </span>
            ))}
          </p>
          <h1 className="display text-[clamp(38px,4.9vw,70px)]">
            {t.heroLines.map((line, i) => (
              <span key={line} className="hero-line block" style={{ animationDelay: `${i * 70}ms` }}>
                {line}
                {i === t.heroLines.length - 1 ? <span className="text-mint">.</span> : " "}
              </span>
            ))}
          </h1>
          <p className="lead mt-6 max-w-[36em] text-[clamp(16px,1.45vw,19px)] leading-[1.9] text-fg-2">{t.heroLead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              {t.seeWork}
              <ArrowDown className="nudge-down size-[18px]" strokeWidth={2} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              {t.getInTouch}
            </a>
          </div>
        </div>
        {phones.length >= 3 && (
          <div aria-hidden="true" className="relative mx-auto aspect-[1/1.12] w-[78%] max-w-[300px] lg:w-full lg:max-w-none">
            {phones.slice(0, 3).map((phone, i) => (
              <div key={phone.src} className={`${FAN[i]} hero-phone`} style={{ animationDelay: `${120 + i * 90}ms` }}>
                <Shot src={phone.src} alt="" sizes="(min-width: 1024px) 230px, 150px" className="phone" priority={i === 1} zoomable={false} />
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="wrap mt-10 lg:mt-9">
        <div className="grid gap-y-6 border-t border-line py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-x-14">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
            <Stat value="5+" label={t.stats.years} />
            <Stat value={String(projectCount)} label={t.stats.projects(projectCount)} />
            <Stat value={String(reviewCount)} label={t.stats.reviews(reviewCount)} title={t.stats.rating(averageRating)} />
            {/* "—" holds the space until the count arrives, so nothing shifts. */}
            <Stat
              value={visitors === null ? "—" : new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(visitors)}
              label={t.stats.visitors(visitors ?? 0)}
              title={visitors === null ? undefined : visitors.toLocaleString("en")}
            />
          </dl>
          <div className="min-w-0 border-t border-line pt-6 lg:border-t-0 lg:border-s lg:ps-14 lg:pt-0">
            <p className="ledger mb-3">{t.workedWith}</p>
            <ul className="flex flex-wrap gap-x-7 gap-y-2 font-display text-[clamp(15px,1.35vw,18px)] font-bold leading-relaxed text-fg-3">
              {t.orgs.map((org) => (
                <li key={org} dir="auto">
                  {org}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function Stat({ value, label, title }: { value: string; label: string; title?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1" title={title}>
      <dt className="ledger text-[12px] sm:text-[13px]">{label}</dt>
      <dd className="order-first font-display text-[clamp(30px,3.6vw,46px)] leading-none font-extrabold">
        <bdi dir="ltr">{value}</bdi>
      </dd>
    </div>
  );
}
