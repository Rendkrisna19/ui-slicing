import React from "react";

export default function CenterEmpty() {
  return (
    <div className="flex flex-col items-center">
      {/* progress bar */}
      <div className="w-[90%] max-w-[760px] h-2 rounded-full bg-white/30 overflow-hidden shadow-inner">
        <div className="h-full w-1/2 float-left bg-[#4f46e5]" />
        <div className="h-full w-1/2 float-left bg-[#f97316]" />
      </div>

      {/* panel kosong transparan */}
      <div className="mt-6 w-full rounded-3xl bg-white/10 backdrop-blur-md ring-1 ring-white/20 shadow-[inset_0_2px_6px_rgba(255,255,255,0.25),0_12px_28px_rgba(0,0,0,0.2)]">
        <div className="h-[460px] sm:h-[500px] md:h-[540px]" />
      </div>
    </div>
  );
}
