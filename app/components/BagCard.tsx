import Image from "next/image";
import Link from "next/link";
import type { Bag } from "../types";

const conditionTone: Record<Bag["condition"], string> = {
  Excellent: "bg-ink/5 text-ink",
  Good: "bg-ink/5 text-ink",
  Fair: "bg-ink/5 text-ink",
};

export default function BagCard({
  bag,
  priority,
}: {
  bag: Bag;
  priority?: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white/40 shadow-sm transition hover:bg-white/60">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
        <Image
          src={bag.imageUrl}
          alt={`${bag.brand} ${bag.name}`}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
        />
      </div>

      <div className="flex flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {bag.brand}
            </p>
            <h3 className="mt-1 line-clamp-2 text-base font-semibold tracking-tight text-ink">
              {bag.name}
            </h3>
          </div>
          <p className="shrink-0 text-sm font-semibold text-ink">
            ${bag.price.toLocaleString()}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${conditionTone[bag.condition]}`}
          >
            Condition: {bag.condition}
          </span>
          <Link
            href="/shop"
            className="text-xs text-ink underline-offset-4 hover:underline"
          >
            View
          </Link>
        </div>

        <p className="line-clamp-2 text-sm text-muted">{bag.description}</p>
      </div>
    </article>
  );
}
