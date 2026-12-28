import * as Dialog from "@radix-ui/react-dialog";
import { Star, X } from "lucide-react";
import type { Testimonial } from "@/contexts/portfolio-data";
import { countryChip } from "@/lib/countries";
import { pick } from "@/lib/projects";
import { useSite } from "./useSite";

function Stars({ value }: { value: number }) {
  const { t } = useSite();
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={t.stars(value)}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden="true" className={`size-3.5 ${i < value ? "fill-amber text-amber" : "text-line-2"}`} strokeWidth={1.5} />
      ))}
    </span>
  );
}

function Byline({ review }: { review: Testimonial }) {
  const { ar, language } = useSite();
  const company = pick(ar, review.company, review.companyAr);
  return (
    <>
      {pick(ar, review.name, review.nameAr)} · {pick(ar, review.role, review.roleAr)}
      {company && !pick(ar, review.role, review.roleAr).includes(company) ? `، ${company}` : ""}
      {review.countryCode && <Country value={review.countryCode} lang={language} />}
    </>
  );
}

/** A small chip with the reviewer's flag and country, so the words stay the focus. */
function Country({ value, lang }: { value: string; lang: string }) {
  const { name, flag, emoji } = countryChip(value, lang);
  return (
    <span className="mt-2 flex w-fit items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-[13px] leading-6">
      {flag ? (
        <img src={flag} alt="" width={18} height={13} className="h-[13px] w-[18px] rounded-[2px] object-cover" loading="lazy" />
      ) : (
        emoji && <span aria-hidden="true">{emoji}</span>
      )}
      {name}
    </span>
  );
}

export default function Reviews({ shown, all, average }: { shown: Testimonial[]; all: Testimonial[]; average: string }) {
  const { t, ar, language } = useSite();
  if (!all.length) return null;
  return (
    <section id="reviews" className="wrap py-20 sm:py-24">
      <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 className="display text-[clamp(30px,3.8vw,50px)]">{t.reviewsTitle}</h2>
        <p className="ledger">{t.reviewsCount(all.length, average)}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 md:gap-7">
        {shown.map((r) => (
          <figure key={r.id} data-reveal className="flex flex-col rounded-[18px] bg-ink-1 p-6 sm:p-9">
            <Stars value={r.rating} />
            <blockquote className="mt-4 font-display text-[clamp(18px,1.75vw,23px)] leading-[1.75] font-medium">
              «{pick(ar, r.text, r.textAr).trim()}»
            </blockquote>
            <figcaption className="mt-auto pt-6 text-sm text-fg-3">
              <Byline review={r} />
            </figcaption>
          </figure>
        ))}
      </div>
      {all.length > shown.length && (
        <Dialog.Root>
          <Dialog.Trigger className="btn btn-ghost mt-7">{t.readAll(all.length)}</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[100] grid items-end bg-black/80 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:place-items-center sm:p-6">
            <Dialog.Content
              dir={ar ? "rtl" : "ltr"}
              className="site flex max-h-[92dvh] w-full flex-col rounded-t-[22px] border-t border-line bg-ink outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-8 sm:max-h-[86dvh] sm:w-[min(760px,100%)] sm:rounded-[22px] sm:border"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4 sm:px-8">
                <Dialog.Title className="display text-2xl">{t.allReviews}</Dialog.Title>
                <Dialog.Close className="grid size-11 place-items-center rounded-full border border-line-2 text-fg" aria-label={t.close}>
                  <X className="size-5" strokeWidth={1.75} />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">{t.reviewsCount(all.length, average)}</Dialog.Description>
              <ul className="overflow-y-auto overscroll-contain px-6 sm:px-8">
                {all.map((r) => (
                  <li key={r.id} className="border-b border-line py-6 last:border-0">
                    <Stars value={r.rating} />
                    <p className="mt-3 text-[16px] leading-[1.9] whitespace-pre-line">{pick(ar, r.text, r.textAr).trim()}</p>
                    <p className="mt-3 text-sm text-fg-3">
                      <Byline review={r} />
                    </p>
                  </li>
                ))}
              </ul>
            </Dialog.Content>
            </Dialog.Overlay>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </section>
  );
}
