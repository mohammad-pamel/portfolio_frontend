import Image from "next/image";
import { cn } from "@/lib/utils";

// Only these hosts go through the Next.js image optimizer (see next.config.ts).
// Any other host is shown as a plain <img> so a pasted link can never crash the page.
const OPTIMIZED_HOSTS = new Set(["res.cloudinary.com"]);

/** Turns a Google Drive "share" link into a direct image link (file must be public). */
export function toImageUrl(url: string) {
  const match =
    url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/) ??
    url.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&#]+)/);

  return match
    ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1600`
    : url;
}

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function SafeImage({
  src,
  alt,
  fill,
  priority,
  sizes,
  width,
  height,
  className,
}: SafeImageProps) {
  const url = toImageUrl(src);

  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
    host = "";
  }

  if (OPTIMIZED_HOSTS.has(host)) {
    return fill ? (
      <Image
        src={url}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
      />
    ) : (
      <Image
        src={url}
        alt={alt}
        width={width ?? 800}
        height={height ?? 600}
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      className={cn(fill && "absolute inset-0 h-full w-full", className)}
    />
  );
}
