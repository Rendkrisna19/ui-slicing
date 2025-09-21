import React from "react";

// import asset kartu
import cardLeft1 from "../assets/ungu1.png";
import cardLeft2 from "../assets/ungu2.png";
import cardLeft3 from "../assets/ungu3.png";
import cardLeft4 from "../assets/ungu4.png";
import cardLeft5 from "../assets/ungu5.png";

import cardRight1 from "../assets/orange6.png";
import cardRight2 from "../assets/orange7.png";
import cardRight3 from "../assets/orange8.png";
import cardRight4 from "../assets/orange9.png";
import cardRight5 from "../assets/orange10.png";

export default function TrainerColumn({ side = "left" }) {
  const isRight = side === "right";

  const leftCards = [cardLeft1, cardLeft2, cardLeft3, cardLeft4, cardLeft5];
  const rightCards = [cardRight1, cardRight2, cardRight3, cardRight4, cardRight5];

  const cards = isRight ? rightCards : leftCards;
  const baseNum = isRight ? 6 : 1;

  return (
    <aside className="p-2">
      <div className="space-y-2">
        {cards.map((src, idx) => (
          <Row key={`${side}-${idx}`} img={src} altText={`Trainer ${baseNum + idx}`} />
        ))}
      </div>
    </aside>
  );
}

function Row({ img, altText }) {
  return (
    <div className="flex justify-center">
      <img
        src={img}
        alt={altText}
        draggable="false"
        className="w-full max-w-[180px] md:max-w-[200px] select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
      />
    </div>
  );
}
