import Shot from "./Shot";
import { useSite } from "./useSite";

/** Up to three phone screens side by side, never wider than 260px so small screenshots stay sharp. */
export default function PhoneRow({ images, title, priority, className = "bg-ink-1" }: { images: string[]; title: string; priority?: boolean; className?: string }) {
  const { t } = useSite();
  return (
    <div className={`flex items-start justify-center gap-[clamp(12px,3vw,40px)] rounded-[18px] px-4 py-10 sm:py-14 ${className}`}>
      {images.map((src, i) => (
        <div key={src} className="w-[min(30%,260px)]" style={{ marginTop: i === 1 ? 0 : "6%" }}>
          <Shot src={src} alt={t.imageOf(title, i + 1)} sizes="(min-width: 1024px) 260px, 30vw" className="phone" fallbackAspect="9 / 19.5" priority={priority && i === 1} badge={false} />
        </div>
      ))}
    </div>
  );
}
