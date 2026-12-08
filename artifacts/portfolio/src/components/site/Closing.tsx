import { useState, type FormEvent } from "react";
import { ArrowDown, Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { supabase } from "@/utils/supabase";
import { useVisitorCount } from "@/hooks/use-visitor-count";
import { useSite } from "./useSite";

type Status = "idle" | "sending" | "sent" | "failed";

/** Same table and fields the old contact form used; the dashboard inbox reads it. */
function MessageForm() {
  const { t } = useSite();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const values = { name: data.name.trim(), email: data.email.trim(), message: data.message.trim() };
    if (values.message.length < 10) {
      setError(t.form.tooShort);
      form.elements.namedItem("message") instanceof HTMLElement && (form.elements.namedItem("message") as HTMLElement).focus();
      return;
    }
    setError("");
    setStatus("sending");
    const result = supabase ? await supabase.from("contact_messages").insert(values) : { error: true };
    if (result.error) return setStatus("failed");
    form.reset();
    setStatus("sent");
  };

  const field =
    "w-full rounded-xl border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.06)] px-4 text-[16px] text-paper placeholder:text-forest-3 focus:border-forest-3 focus:outline-none focus-visible:outline-2 focus-visible:outline-mint";
  return (
    <form onSubmit={submit} className="grid gap-4" noValidate={false}>
      <h3 className="display text-[24px]">{t.form.title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          {t.form.name}
          <input name="name" required minLength={2} autoComplete="name" className={`${field} min-h-12`} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          {t.form.email}
          <input name="email" type="email" required autoComplete="email" dir="ltr" className={`${field} min-h-12 text-start`} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">
        {t.form.message}
        <textarea name="message" required minLength={10} rows={4} className={`${field} resize-y py-3`} aria-describedby="form-status" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? t.form.sending : t.form.send}
          <Send className="size-4 rtl:-scale-x-100" strokeWidth={1.75} aria-hidden="true" />
        </button>
        <p id="form-status" role="status" aria-live="polite" className="text-[15px] font-medium">
          {error || (status === "sent" ? t.form.sent : status === "failed" ? t.form.failed : "")}
        </p>
      </div>
    </form>
  );
}

export default function Closing() {
  const { t, personalInfo, language } = useSite();
  const { count } = useVisitorCount();
  const socials = [
    { href: personalInfo.whatsapp, label: "WhatsApp", Icon: MessageCircle },
    { href: personalInfo.telegram, label: "Telegram", Icon: Send },
    { href: personalInfo.github, label: "GitHub", Icon: Github },
    { href: personalInfo.linkedin, label: "LinkedIn", Icon: Linkedin },
  ].filter((s) => s.href);
  const cv = personalInfo.cvUrl && personalInfo.cvUrl !== "#" ? personalInfo.cvUrl : "";

  return (
    <footer id="contact" className="on-dark bg-forest pt-[clamp(64px,8vw,110px)] pb-10 text-paper">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div data-reveal className="min-w-0">
            <h2 className="display mb-5 text-[clamp(44px,7.4vw,112px)] !leading-[1.15]">{t.closingTitle}</h2>
            <p className="lead mb-9 max-w-[30em] text-[clamp(17px,1.6vw,21px)] leading-[1.8] text-forest-fg">{t.closingLead}</p>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${personalInfo.email}`} className="btn btn-primary min-h-14 px-7 text-[17px]">
                <Mail className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {t.emailMe}
              </a>
              {cv && (
                <a href={cv} target="_blank" rel="noreferrer" className="btn min-h-14 border border-forest-3/60 px-7 text-[17px] text-paper hover:border-forest-3">
                  {t.downloadCv}
                  <ArrowDown className="nudge-down size-5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              dir="ltr"
              className="mt-9 inline-block max-w-full font-mono text-[clamp(15px,1.9vw,24px)] break-all text-paper underline decoration-forest-3 decoration-1 underline-offset-8"
            >
              {personalInfo.email}
            </a>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn min-h-11 border border-[rgba(255,255,255,0.2)] px-4 text-[15px] text-paper hover:bg-white/5"
                  >
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="min-w-0 rounded-[22px] bg-[rgba(0,0,0,0.18)] p-6 sm:p-8 lg:self-end">
            <MessageForm />
          </div>
        </div>
        <div className="ledger mt-16 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-[rgba(255,255,255,0.14)] pt-6 !text-forest-3">
          <span>{t.location}</span>
          {count !== null && <span>{t.visitors(count.toLocaleString(language === "ar" ? "ar-u-nu-latn" : "en"))}</span>}
          <bdi dir="ltr">© {new Date().getFullYear()} ahmadalhariri.dev</bdi>
        </div>
      </div>
    </footer>
  );
}
