"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, title }) {
  const list = images && images.length ? images : [null];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-4">
      {list.length > 1 && (
        <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible no-scrollbar">
          {list.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`shrink-0 w-16 h-16 rounded-lg border overflow-hidden bg-brand-cream/50 p-1 ${i === active ? "border-brand-orange ring-1 ring-brand-orange" : "border-brand-line"}`}
            >
              {img && <Image src={img} alt={`${title} ${i + 1}`} width={64} height={64} className="w-full h-full object-contain" />}
            </button>
          ))}
        </div>
      )}
      <div className="flex-1 relative aspect-square rounded-2xl border border-brand-line bg-brand-cream/40 overflow-hidden">
        {list[active] ? (
          <Image src={list[active]} alt={title} fill sizes="(max-width:768px) 100vw, 560px" className="object-contain p-6" priority />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-muted">No image</div>
        )}
      </div>
    </div>
  );
}
