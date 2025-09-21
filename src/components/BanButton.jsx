// src/components/BanButton.jsx
import React from "react";

export default function BanButton({ icon, side = "left" }) {
  const pos =
    side === "left"
      ? "left-4 md:left-6 top-4 md:top-6"
      : "right-4 md:right-6 top-4 md:top-6";

  return (
    <div
      className={`absolute ${pos} z-20 h-12 w-12 md:h-14 md:w-14 rounded-xl
                  bg-white/25 backdrop-blur-md shadow-[0_8px_20px_rgba(0,0,0,0.25)]
                  ring-1 ring-white/60 flex items-center justify-center`}
    >
      <div className="h-10 w-10 md:h-12 md:w-12 rounded-lg bg-white/30 ring-2 ring-red-500/80 flex items-center justify-center">
        <img
          src={icon}
          alt="ban"
          className="h-6 w-6 md:h-7 md:w-7 object-contain select-none"
          draggable="false"
        />
      </div>
    </div>
  );
}
