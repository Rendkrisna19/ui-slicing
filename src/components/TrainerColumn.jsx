import React from "react";

export default function TrainerColumn({ side = "left", trainers = [] }) {
  const isRight = side === "right";
  const wrapBg = isRight
    ? "bg-gradient-to-b from-[#ff9e5a]/70 to-[#f3742e]/70"
    : "bg-gradient-to-b from-[#6f59f5]/70 to-[#5a4ae3]/70";

  return (
    <aside className={`rounded-2xl p-3 md:p-4 ${wrapBg}`}>
      <div className="space-y-3 md:space-y-4">
        {trainers.map((t, idx) => (
          <Row key={idx} data={t} right={isRight} />
        ))}
      </div>
    </aside>
  );
}

function Row({ data, right }) {
  const rowBg = right ? "bg-[#f08a4a]/85" : "bg-[#5c49e6]/85";

  if (right) {
    return (
      <div
        className={`flex min-h-[72px] items-center justify-between gap-3 rounded-xl p-3 shadow ring-1 ring-white/10 ${rowBg}`}
      >
        {/* avatar + nama */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <img
            src={data.avatar}
            alt={data.name}
            className="h-12 w-12 md:h-14 md:w-14 select-none rounded-full border-2 border-white/70 shadow"
            draggable="false"
          />
          <div className="truncate text-sm md:text-base font-semibold text-white">
            {data.name}
          </div>
        </div>

        {/* badge */}
        <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
          <img
            src={data.badge}
            alt="badge"
            className="h-9 w-9 md:h-10 md:w-10 object-contain"
            draggable="false"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex min-h-[72px] items-center gap-3 rounded-xl p-3 shadow ring-1 ring-white/10 ${rowBg}`}
    >
      {/* badge */}
      <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
        <img
          src={data.badge}
          alt="badge"
          className="h-9 w-9 md:h-10 md:w-10 object-contain"
          draggable="false"
        />
      </div>

      {/* avatar + nama */}
      <img
        src={data.avatar}
        alt={data.name}
        className="h-12 w-12 md:h-14 md:w-14 select-none rounded-full border-2 border-white/70 shadow"
        draggable="false"
      />
      <div className="truncate text-sm md:text-base font-semibold text-white">
        {data.name}
      </div>
    </div>
  );
}
