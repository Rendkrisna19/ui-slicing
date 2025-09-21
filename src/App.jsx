import React from "react";
import TrainerColumn from "./components/TrainerColumn";
import CenterEmpty from "./components/CenterEmpty";
import BanButton from "./components/BanButton";

// aset (import)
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
      {/* overlay lembut ungu → oranye */}
      <div className="min-h-screen w-full bg-gradient-to-r from-[#5f69f5]/60 via-transparent to-[#ff8a3d]/60 flex items-center">
        <div className="relative mx-auto w-[96%] max-w-[1380px] px-4 md:px-8 py-6 md:py-10">

          {/* GRID 3 KOLOM */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">

            {/* === KIRI === */}
            <div className="md:col-span-3 relative">
              {/* Ban button: di atas card pertama */}
              <BanButton
                icon={forbidIcon}
                side="left"
                className="absolute -top-12 left-1/2 -translate-x-3/2"
              />
              <TrainerColumn side="left" trainers={leftTrainers} />
            </div>

            {/* === TENGAH === */}
            <div className="md:col-span-6">
              <CenterEmpty />
            </div>

            {/* === KANAN === */}
            <div className="md:col-span-3 relative">
              {/* Ban button: di atas card pertama */}
              <BanButton
                icon={forbidIcon}
                side="right"
                className="absolute -top-12 left-2/3 -translate-x-1/2"
              />
              <TrainerColumn side="right" trainers={rightTrainers} />
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
