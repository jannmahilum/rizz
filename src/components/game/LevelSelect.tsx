import { motion } from "framer-motion";
import { Level } from "@/types/game";
import { useState } from "react";

interface LevelSelectProps {
  levels: Level[];
  onSelectLevel: (levelIndex: number) => void;
  onExit: () => void;
}

// Pixel star for ratings
const PixelStar = ({ filled }: { filled: boolean }) => (
  <svg
    viewBox="0 0 8 8"
    className="w-5 h-5"
    style={{ imageRendering: "pixelated" }}
  >
    <rect x="3" y="0" width="2" height="2" fill={filled ? "#FFD60A" : "#555"} />
    <rect x="0" y="3" width="2" height="2" fill={filled ? "#FFD60A" : "#555"} />
    <rect x="6" y="3" width="2" height="2" fill={filled ? "#FFD60A" : "#555"} />
    <rect x="3" y="6" width="2" height="2" fill={filled ? "#FFD60A" : "#555"} />
    <rect x="2" y="2" width="4" height="4" fill={filled ? "#FFD60A" : "#555"} />
  </svg>
);

// Pixel checkmark
const PixelCheck = () => (
  <svg
    viewBox="0 0 16 16"
    className="w-6 h-6"
    style={{ imageRendering: "pixelated" }}
  >
    <rect x="12" y="2" width="2" height="2" fill="#32CD32" />
    <rect x="10" y="4" width="2" height="2" fill="#32CD32" />
    <rect x="8" y="6" width="2" height="2" fill="#32CD32" />
    <rect x="6" y="8" width="2" height="2" fill="#32CD32" />
    <rect x="4" y="6" width="2" height="2" fill="#32CD32" />
    <rect x="2" y="4" width="2" height="2" fill="#32CD32" />
  </svg>
);

export const LevelSelect: React.FC<LevelSelectProps> = ({
  levels,
  onSelectLevel,
  onExit,
}) => {
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const allLevelsCompleted = levels.every((level) => level.completed);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-8"
      style={{
        background: "#87CEEB",
        backgroundImage: "linear-gradient(180deg, #87CEEB 0%, #98D8C8 100%)",
      }}
    >
      {/* Pixel ground */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-[#8B4513]">
        <div
          className="h-8 bg-[#228B22]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #228B22 0px, #228B22 8px, #32CD32 8px, #32CD32 16px)",
          }}
        />
      </div>

      {/* Exit Button */}
      <motion.div
        className="absolute top-8 left-8 z-20"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={onExit}
          className="bg-[#FFD60A] hover:bg-[#FFE44D] text-[#2D2D34] text-sm px-6 py-3 
                     pixel-btn border-0 rounded-none"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
        >
          BACK
        </button>
      </motion.div>

      <div className="max-w-6xl w-full">
        {/* Title */}
        <motion.h1
          className="text-4xl md:text-5xl text-center text-[#2D2D34] drop-shadow-lg mb-8"
          style={{
            fontFamily: "'Press Start 2P', cursive",
            textShadow: "4px 4px 0 #6B4C6F",
          }}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          RIZZ ADVENTURE
        </motion.h1>

        <motion.p
          className="text-center text-[#2D2D34] mb-8"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "12px" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          SELECT A LEVEL
        </motion.p>

        {/* Level Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level, index) => (
            <motion.button
              key={level.id}
              onClick={() => {
                if (level.unlocked) {
                  onSelectLevel(index);
                }
              }}
              className={`
                relative bg-[#FFF5E1] p-6 pixel-border
                ${
                  level.unlocked
                    ? "hover:bg-[#FFE4B5] cursor-pointer"
                    : "opacity-60 cursor-not-allowed hover:opacity-80"
                }
              `}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              disabled={!level.unlocked}
            >
              {/* Completed Icon */}
              {level.completed && (
                <div className="absolute top-4 right-4">
                  <PixelCheck />
                </div>
              )}

              {/* Level Number with Cat */}
              <div className="flex items-center justify-center w-16 h-16 bg-[#98D8C8] pixel-border mx-auto mb-4">
                <span
                  className="text-[#2D2D34] text-xl"
                  style={{ fontFamily: "'Press Start 2P', cursive" }}
                >
                  {index + 1}
                </span>
              </div>

              {/* Level Name */}
              <h3
                className="text-[#2D2D34] text-center mb-2"
                style={{
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: "10px",
                }}
              >
                {level.name}
              </h3>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <PixelStar key={i} filled={i < level.stars} />
                ))}
              </div>

              {/* Play Button */}
              {level.unlocked && (
                <div className="text-center">
                  <span
                    className="text-[#FF006E]"
                    style={{
                      fontFamily: "'Press Start 2P', cursive",
                      fontSize: "8px",
                    }}
                  >
                    {level.completed ? "REPLAY" : "START"} &gt;
                  </span>
                </div>
              )}

              {!level.unlocked && (
                <p
                  className="text-[#6B4C6F] text-center"
                  style={{
                    fontFamily: "'Press Start 2P', cursive",
                    fontSize: "6px",
                  }}
                >
                  LOCKED
                </p>
              )}
            </motion.button>
          ))}

          {/* Special 6th Item - Final Surprise */}
          <motion.button
            onClick={() => {
              if (allLevelsCompleted) {
                setShowFinalMessage(true);
              }
            }}
            whileHover={allLevelsCompleted ? { scale: 1.05 } : {}}
            whileTap={allLevelsCompleted ? { scale: 0.95 } : {}}
            className={`
              relative p-6 pixel-border bg-[#FFF5E1]
              ${
                levels.every((level) => level.completed)
                  ? "cursor-pointer hover:scale-105 transition-transform"
                  : "opacity-60 cursor-not-allowed"
              }
            `}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: levels.length * 0.1 }}
          >
            {/* Rizz Cat Icon */}
            <div className="flex flex-col items-center justify-center gap-3">
              <div className="flex items-center justify-center w-16 h-16 bg-white pixel-border">
                <svg
                  viewBox="0 0 32 32"
                  className="w-12 h-12"
                  style={{ imageRendering: "pixelated" }}
                >
                  {/* Tail - BLACK */}
                  <rect x="2" y="18" width="6" height="4" fill="#2D2D34" />
                  <rect x="0" y="14" width="4" height="4" fill="#2D2D34" />
                  <rect x="0" y="12" width="2" height="4" fill="#2D2D34" />

                  {/* Cat body - white */}
                  <rect x="8" y="14" width="16" height="12" fill="#FFFFFF" />
                  <rect x="6" y="16" width="2" height="8" fill="#FFFFFF" />
                  <rect x="24" y="16" width="2" height="8" fill="#FFFFFF" />

                  {/* Cat head - white */}
                  <rect x="8" y="6" width="16" height="10" fill="#FFFFFF" />
                  <rect x="6" y="8" width="2" height="6" fill="#FFFFFF" />
                  <rect x="24" y="8" width="2" height="6" fill="#FFFFFF" />

                  {/* Ears - white with pink inside */}
                  <rect x="6" y="2" width="4" height="6" fill="#FFFFFF" />
                  <rect x="22" y="2" width="4" height="6" fill="#FFFFFF" />
                  <rect x="8" y="4" width="2" height="4" fill="#FFB6C1" />
                  <rect x="22" y="4" width="2" height="4" fill="#FFB6C1" />

                  {/* Eyes - cute pixel eyes */}
                  <rect x="10" y="8" width="4" height="4" fill="#2D2D34" />
                  <rect x="18" y="8" width="4" height="4" fill="#2D2D34" />
                  <rect x="12" y="8" width="2" height="2" fill="#FFFFFF" />
                  <rect x="20" y="8" width="2" height="2" fill="#FFFFFF" />

                  {/* Nose - pink */}
                  <rect x="14" y="12" width="4" height="2" fill="#FFB6C1" />

                  {/* Mouth */}
                  <rect x="14" y="14" width="1" height="2" fill="#2D2D34" />
                  <rect x="17" y="14" width="1" height="2" fill="#2D2D34" />

                  {/* Whiskers */}
                  <rect x="2" y="12" width="4" height="1" fill="#CCCCCC" />
                  <rect x="2" y="14" width="4" height="1" fill="#CCCCCC" />
                  <rect x="26" y="12" width="4" height="1" fill="#CCCCCC" />
                  <rect x="26" y="14" width="4" height="1" fill="#CCCCCC" />

                  {/* Legs - white */}
                  <rect x="10" y="26" width="4" height="4" fill="#FFFFFF" />
                  <rect x="18" y="26" width="4" height="4" fill="#FFFFFF" />

                  {/* Paws - pink */}
                  <rect x="10" y="28" width="4" height="2" fill="#FFB6C1" />
                  <rect x="18" y="28" width="4" height="2" fill="#FFB6C1" />

                  {/* Outline - darker border for pixel look */}
                  <rect x="8" y="6" width="16" height="1" fill="#AAAAAA" />
                  <rect x="8" y="25" width="16" height="1" fill="#AAAAAA" />
                </svg>
              </div>

              {/* Unlock Text */}
              <p
                className="text-center text-[#2D2D34] px-2"
                style={{
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: "12px",
                }}
              >
                {allLevelsCompleted
                  ? "click this for Rizz surpise hehe"
                  : "Unlock all levels to unlock this surprise, Coi"}
              </p>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Final Message Modal */}
      {showFinalMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            background: "rgba(45, 45, 52, 0.95)",
          }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
            className="relative max-w-2xl w-full mx-4 p-8 rounded-3xl text-center"
            style={{
              background: "linear-gradient(135deg, #FFE5EC 0%, #E0BBE4 100%)",
              boxShadow:
                "0 20px 60px rgba(255, 0, 110, 0.4), inset 0 0 40px rgba(255, 255, 255, 0.3)",
              border: "4px solid #6B4C6F",
            }}
          >
            <h2
              className="text-4xl mb-6"
              style={{
                fontFamily: "'Press Start 2P', cursive",
                color: "#2D2D34",
                textShadow: "4px 4px 0px rgba(107, 76, 111, 0.3)",
              }}
            >
              Gotchaaa!
            </h2>
            <p
              className="text-2xl mb-4"
              style={{
                fontFamily: "'Press Start 2P', cursive",
                color: "#6B4C6F",
                lineHeight: "1.8",
              }}
            >
              HAHAHAHA
            </p>
            <p
              className="text-xl"
              style={{
                fontFamily: "'Press Start 2P', cursive",
                color: "#2D2D34",
                lineHeight: "1.8",
              }}
            >
              Rizz doesnt actually have a surpise for u, but I think mami J does hehe
            </p>
            <button
              onClick={() => setShowFinalMessage(false)}
              className="mt-8 px-8 py-4 rounded-xl text-xl"
              style={{
                background: "#FF006E",
                color: "#FFFFFF",
                fontFamily: "'Press Start 2P', cursive",
                border: "3px solid #6B4C6F",
                boxShadow: "0 8px 0 #6B4C6F",
                transform: "translateY(0)",
                transition: "all 0.1s",
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = "translateY(8px)";
                e.currentTarget.style.boxShadow = "0 0 0 #6B4C6F";
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 0 #6B4C6F";
              }}
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};
