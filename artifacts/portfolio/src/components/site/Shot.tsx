import { useState, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Maximize2, X } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import { imageSize } from "@/lib/projects";
import { useSite } from "./useSite";

type ShotProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Largest image above the fold: load it first. */
  priority?: boolean;
  /** Tap to see the full screenshot; used wherever the image is cropped or small. */
  zoomable?: boolean;
  /** Box reserved for an image whose size isn't in the manifest yet. */
  fallbackAspect?: string;
  /** Show the expand icon. Off for small phone screens, where it would cover the screen. */
  badge?: boolean;
};

export default function Shot({ src, alt, sizes, className = "shot", style, priority, zoomable = true, fallbackAspect = "16 / 10", badge = true }: ShotProps) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const known = imageSize(src);
  // Phone screens sit in a device frame and screenshots marked "browser" in a window frame.
  const classes = className.split(" ");
  // A database image as wide as 9:16 is a store graphic that already draws a phone,
  // so it goes bare; a taller one is a real screenshot and gets the frame.
  const remote = /^https?:/.test(src);
  const storeGraphic = classes.includes("phone") && remote && (!known || known.width / known.height > 0.5);
  const frame = storeGraphic ? undefined : classes.includes("phone") ? "device" : classes.includes("browser") ? "window" : undefined;
  const picture = (
    <ResponsiveImage
      src={src}
      alt={alt}
      sizes={sizes}
      className={frame ? `${frame}-screen` : storeGraphic ? "device-plain" : className}
      style={{ ...(known ? null : { aspectRatio: fallbackAspect, objectFit: "cover" }), ...(frame ? null : style) }}
      {...(priority ? { loading: "eager", fetchPriority: "high" } : {})}
    />
  );
  const image = frame ? (
    <span className={frame === "device" && !remote ? `${className} has-cam` : className} style={style}>
      {picture}
    </span>
  ) : (
    picture
  );
  if (!zoomable) return image;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" className="group relative block w-full cursor-zoom-in text-start" aria-label={`${t.openImage}: ${alt}`}>
          {image}
          {badge && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 end-3 grid size-10 place-items-center rounded-full bg-ink/75 text-fg opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
          >
            <Maximize2 className="size-4" strokeWidth={1.75} />
          </span>
          )}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/90 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content className="fixed inset-0 z-[101] grid place-items-center p-4 sm:p-10 outline-none data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0">
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          <Dialog.Description className="sr-only">{t.openImage}</Dialog.Description>
          <Dialog.Close className="absolute top-4 end-4 z-10 grid size-12 place-items-center rounded-full bg-ink-2 text-fg hover:bg-line" aria-label={t.close}>
            <X className="size-5" strokeWidth={1.75} />
          </Dialog.Close>
          <ResponsiveImage
            src={src}
            alt={alt}
            sizes="100vw"
            loading="eager"
            className="max-h-[calc(100dvh-6rem)] w-auto max-w-full rounded-xl object-contain"
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
