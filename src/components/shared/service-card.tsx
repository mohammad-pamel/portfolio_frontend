import Image from "@/components/shared/safe-image";
import { card } from "@/lib/styles";
import { formatPrice } from "@/lib/utils";
import type { Service } from "@/types";

export default function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const price =
    service.startingPrice != null ? formatPrice(service.startingPrice) : "";

  return (
    <article className={`${card} flex h-full flex-col overflow-hidden`}>
      {service.image && (
        <div className="relative aspect-[16/9] border-b border-line bg-surface-2">
          <Image
            src={service.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span className="font-mono text-xs text-muted/60">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">{service.title}</h3>
        <p className="mt-2 line-clamp-4 text-sm text-justify hyphens-auto leading-6 text-muted">
          {service.shortDescription ?? service.description}
        </p>
        {price && (
          <p className="mt-auto pt-5 font-mono text-xs uppercase tracking-wider text-accent">
            Starting at {price}
          </p>
        )}
      </div>
    </article>
  );
}
