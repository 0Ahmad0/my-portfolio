/* The same mark as the intro curtain in index.html (its classes live there, so
   this paints with no extra CSS or JS). role="status" + sr-only text names it. */
export default function Loader({ className = "" }: { className?: string }) {
  return (
    <div role="status" className={`grid justify-items-center gap-[1.4rem] ${className}`}>
      <span className="splash-logo text-fg" dir="ltr" aria-hidden="true">
        <svg viewBox="0 0 92 92">
          <rect x="1" y="1" width="90" height="90" rx="26" />
        </svg>
        <b>AH</b>
      </span>
      <span className="splash-line" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
