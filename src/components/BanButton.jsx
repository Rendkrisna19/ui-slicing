import React from "react";

export default function BanButton({ icon, side = "left", className = "" }) {
  return (
    <div
      className={
        "z-20 h-14 w-14 md:h-16 md:w-16 rounded-xl " +
        "" +
        "flex items-center justify-center " +
        className
      }
      title={side === "left" ? "Ban kiri" : "Ban kanan"}
    >
      <img
        src={icon}
        alt="ban"
        className="h-12 w-12 md:h-12 md:w-12 object-contain select-none"
        draggable="false"
      />
    </div>
  );
}
