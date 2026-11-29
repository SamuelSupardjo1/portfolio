import Image from "next/image";

/** Web app screenshot shown whole (never cropped) inside a minimal browser window. */
export function BrowserFrame({ src, alt, sizes, priority, zoom }: { src: string; alt: string; sizes?: string; priority?: boolean; zoom?: boolean }) {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-paper-2">
      <div aria-hidden className="flex h-6 items-center gap-1.5 border-b border-line px-2.5">
        <span className="size-2 rounded-full bg-pen/70" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </div>
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={900}
          sizes={sizes}
          priority={priority}
          className={`block h-auto w-full ${zoom ? "transition-transform duration-500 ease-[var(--ease-pen)] group-hover:scale-[1.03]" : ""}`}
        />
      </div>
    </div>
  );
}
