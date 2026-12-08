import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  Briefcase,
  LayoutGrid,
  Mail,
  Menu,
  MessageSquareQuote,
  Moon,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { useSite } from "./useSite";

const menuIcons = {
  work: LayoutGrid,
  experience: Briefcase,
  reviews: MessageSquareQuote,
  about: UserRound,
  contact: Mail,
};

/** Top bar. On a project page the section links lead back to the homepage. */
export default function SiteHeader({ onHome = true }: { onHome?: boolean }) {
  const { t, ar, setLanguage, personalInfo } = useSite();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const base = onHome ? "" : "/";
  const links = [
    ["work", t.nav.work],
    ["experience", t.nav.experience],
    ["reviews", t.nav.reviews],
    ["about", t.nav.about],
  ] as const;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleLanguage = () => setLanguage(ar ? "en" : "ar");
  // The saved choice is applied before first paint by a script in index.html.
  const [light, setLight] = useState(() =>
    document.documentElement.classList.contains("light"),
  );
  const toggleTheme = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    document.documentElement.classList.toggle("dark", !next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next ? "#f5f3ee" : "#0e0f0d");
    try {
      localStorage.setItem("portfolio_theme", next ? "light" : "dark");
    } catch {
      /* private mode: the choice lasts for this visit */
    }
    setLight(next);
  };
  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={light}
      aria-label={t.lightMode}
      title={t.lightMode}
      className="grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-fg transition-colors hover:border-fg-3"
    >
      {light ? (
        <Moon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Sun className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
  const name = ar
    ? personalInfo.nameAr || personalInfo.name
    : personalInfo.name;

  return (
    <header className="relative z-30">
      <div className="wrap flex min-h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-[19px] font-extrabold whitespace-nowrap text-fg no-underline"
        >
          {name}
        </Link>
        <nav
          aria-label={t.menu}
          className="hidden items-center gap-7 text-[15px] lg:flex"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`${base}#${id}`}
              className="text-fg no-underline transition-colors hover:text-mint"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleLanguage}
            lang={ar ? "en" : "ar"}
            className="min-h-10 rounded-full border border-line-2 px-4 text-sm text-fg transition-colors hover:border-fg-3"
          >
            {t.switchLang}
          </button>
          {themeButton}
          <a
            href={`${base}#contact`}
            className="btn btn-light min-h-11 px-5 text-[15px]"
          >
            {t.nav.contact}
          </a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          {themeButton}
          <button
            type="button"
            onClick={toggleLanguage}
            lang={ar ? "en" : "ar"}
            aria-label={t.switchLang}
            className="grid size-11 place-items-center rounded-full border border-line-2 text-sm font-semibold text-fg"
          >
            {t.switchLangShort}
          </button>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.closeMenu : t.menu}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line-2 text-fg"
          >
            {open ? (
              <X className="size-[18px]" strokeWidth={1.75} />
            ) : (
              <Menu className="size-[18px]" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="site-menu"
          aria-label={t.menu}
          className="absolute inset-x-0 top-full border-y border-line bg-ink shadow-[0_24px_48px_rgba(0,0,0,0.5)] animate-in fade-in-0 slide-in-from-top-2 duration-200 lg:hidden"
        >
          <ul className="wrap flex flex-col py-3">
            {[...links, ["contact", t.nav.contact] as const].map(
              ([id, label]) => {
                const Icon = menuIcons[id];
                return (
                  <li key={id} className="border-b border-line last:border-0">
                    <a
                      href={`${base}#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center gap-3.5 text-[17px] font-medium text-fg no-underline transition-colors hover:text-mint"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-2 text-fg-2">
                        <Icon
                          className="size-[17px]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      {label}
                    </a>
                  </li>
                );
              },
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
