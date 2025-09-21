import React from "react";
import TrainerColumn from "./components/TrainerColumn";
import CenterEmpty from "./components/CenterEmpty";

// aset
import bgDesktop from "./assets/bg.png";
import forbidIcon from "./assets/BanCard.png";
import trainerAvatar from "./assets/Avatar.png";
import badgePurple from "./assets/Pokemon.png";
import badgeOrange from "./assets/Pokemon (1).png";

const leftTrainers = [
  { name: "Trainer 1", avatar: trainerAvatar, badge: badgePurple },
  { name: "Trainer 2", avatar: trainerAvatar, badge: badgePurple },
  { name: "Trainer 3", avatar: trainerAvatar, badge: badgePurple },
  { name: "Trainer 4", avatar: trainerAvatar, badge: badgePurple },
  { name: "Trainer 5", avatar: trainerAvatar, badge: badgePurple },
];

const rightTrainers = [
  { name: "Trainer 6", avatar: trainerAvatar, badge: badgeOrange },
  { name: "Trainer 7", avatar: trainerAvatar, badge: badgeOrange },
  { name: "Trainer 8", avatar: trainerAvatar, badge: badgeOrange },
  { name: "Trainer 9", avatar: trainerAvatar, badge: badgeOrange },
  { name: "Trainer 10", avatar: trainerAvatar, badge: badgeOrange },
];

export default function App() {
  return (
    <main
      className="min-h-screen w-full overflow-x-hidden flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgDesktop})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="min-h-screen w-full bg-gradient-to-r from-[#5f69f5]/60 via-transparent to-[#ff8a3d]/60 flex items-center">
        {/* BOARD */}
        <div className="relative mx-auto w-[96%] max-w-[1380px] px-4 md:px-8 py-6 md:py-10">
          <div className="relative rounded-[22px] bg-white/10 backdrop-blur-sm ring-1 ring-white/15 shadow-[0_18px_50px_rgba(0,0,0,0.35)] px-5 md:px-8 py-6 md:py-10">
            {/* ban buttons */}
            <img
              src={forbidIcon}
              alt="ban-left"
              className="absolute left-5 top-5 h-12 w-12 md:h-14 md:w-14 select-none"
              draggable="false"
            />
            <img
              src={forbidIcon}
              alt="ban-right"
              className="absolute right-5 top-5 h-12 w-12 md:h-14 md:w-14 select-none"
              draggable="false"
            />

            {/* grid 3 kolom */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* kiri */}
              <div className="md:col-span-3">
                <TrainerColumn side="left" trainers={leftTrainers} />
              </div>

              {/* tengah kosong */}
              <div className="md:col-span-6">
                <CenterEmpty />
              </div>

              {/* kanan */}
              <div className="md:col-span-3">
                <TrainerColumn side="right" trainers={rightTrainers} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
