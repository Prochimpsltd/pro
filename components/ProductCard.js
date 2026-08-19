import Link from "next/link";
import Image from "next/image";
import { formatPrice, discountPercent } from "@/lib/format";

export default function ProductCard({ product }) {
  const { title, handle, image, price, compareAt, available } = product;
  const off = discountPercent(price, compareAt);

  return (
    <Link
      href={`/product/${handle}`}
      className="group flex flex-col bg-white rounded-xl border border-brand-line hover:shadow-hover hover:border-brand-orange/40 transition-all overflow-hidden h-full"
    >
      <div className="relative aspect-square bg-brand-cream/50 p-3">
        {off > 0 && (
          <span className="absolute top-2 left-2 z-10 brand-gradient text-white text-[11px] font-bold px-2 py-1 rounded-md">
            -{off}%
          </span>
        )}
        {!available && (
          <span className="absolute top-2 right-2 z-10 bg-brand-ink/80 text-white text-[10px] font-semibold px-2 py-1 rounded-md">
            Out of stock
          </span>
        )}
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width:768px) 45vw, 220px"
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-muted text-xs">No image</div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-3.5 pt-3">
        {product.vendor ? (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-muted mb-1">{product.vendor}</span>
        ) : null}
        <h3 className="text-[13px] leading-snug text-brand-ink line-clamp-2 min-h-[34px] group-hover:text-brand-orange">
          {title}
        </h3>
        <div className="mt-auto pt-3 flex items-end gap-2">
          <span className="text-lg font-bold text-brand-ink">{formatPrice(price)}</span>
          {compareAt && compareAt > price ? (
            <span className="text-xs text-brand-muted line-through mb-0.5">{formatPrice(compareAt)}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
