import React from "react";

export default function CenterEmpty() {
  return (
    <div className="h-full w-full">
      {/* Kosong transparan → biarkan background asli */}
      <div className="h-[400px] md:h-[480px]" />
    </div>
  );
}
