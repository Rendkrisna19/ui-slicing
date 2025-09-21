import React from "react";

export default function PokemonCard({ name, img, typeColor = "#6b7280" }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15 shadow-md">
      {/* 2 baris: gambar (1fr) + label (auto) agar rapi & tidak terpotong */}
      <div className="grid h-full grid-rows-[1fr_auto]">
        <div className="flex items-center justify-center p-2 sm:p-3 md:p-3.5">
          <img
            src={img}
            alt={name}
            className="h-full w-full max-h-36 md:max-h-40 lg:max-h-44 object-contain select-none"
            draggable="false"
          />
        </div>

        <div
          className="text-center font-extrabold tracking-wide text-white text-[10px] sm:text-xs md:text-xs py-1 sm:py-1.5"
          style={{ backgroundColor: typeColor }}
        >
          {name}
        </div>
      </div>

      {/* subtle hover glow */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 transition group-hover:ring-white/25" />
    </div>
  );
}
