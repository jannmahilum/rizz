import { motion } from 'framer-motion';
import { GameState } from '@/types/game';

interface HUDProps {
  gameState: GameState;
}

// Pixel heart for lives
const PixelHeart = () => (
  <svg viewBox="0 0 8 8" className="w-5 h-5" style={{ imageRendering: 'pixelated' }}>
    <rect x="1" y="1" width="2" height="2" fill="#FF006E" />
    <rect x="5" y="1" width="2" height="2" fill="#FF006E" />
    <rect x="0" y="2" width="8" height="3" fill="#FF006E" />
    <rect x="1" y="5" width="6" height="2" fill="#FF006E" />
    <rect x="2" y="7" width="4" height="1" fill="#FF006E" />
    <rect x="3" y="8" width="2" height="1" fill="#FF006E" />
    <rect x="1" y="2" width="1" height="1" fill="#FF69B4" />
  </svg>
);

// Pixel star
const PixelStar = () => (
  <svg viewBox="0 0 8 8" className="w-4 h-4" style={{ imageRendering: 'pixelated' }}>
    <rect x="3" y="0" width="2" height="2" fill="#FFD60A" />
    <rect x="0" y="3" width="2" height="2" fill="#FFD60A" />
    <rect x="6" y="3" width="2" height="2" fill="#FFD60A" />
    <rect x="3" y="6" width="2" height="2" fill="#FFD60A" />
    <rect x="2" y="2" width="4" height="4" fill="#FFD60A" />
  </svg>
);

// Pixel gift
const PixelGift = () => (
  <svg viewBox="0 0 8 8" className="w-4 h-4" style={{ imageRendering: 'pixelated' }}>
    <rect x="3" y="0" width="2" height="2" fill="#FF006E" />
    <rect x="1" y="2" width="6" height="2" fill="#00F5FF" />
    <rect x="3" y="2" width="2" height="2" fill="#FF006E" />
    <rect x="2" y="4" width="4" height="4" fill="#00F5FF" />
    <rect x="3" y="4" width="2" height="4" fill="#FF006E" />
  </svg>
);

export const HUD: React.FC<HUDProps> = ({ gameState }) => {
  return (
    <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none z-10">
      <div className="flex justify-center mb-4">
        {/* Level Indicator - CENTER */}
        <div className="bg-[#2D2D34]/80 px-4 py-2 pixel-border">
          <span 
            className="text-white text-sm"
            style={{ fontFamily: "'Press Start 2P', cursive" }}
          >
            LVL {gameState.currentLevel + 1}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-start">
        {/* Lives and Collectibles - LEFT */}
        <div className="flex flex-col gap-2">
          <div className="bg-[#2D2D34]/80 px-4 py-2 pixel-border">
            <div className="flex items-center gap-2">
              <span 
                className="text-white text-xs"
                style={{ fontFamily: "'Press Start 2P', cursive" }}
              >
                HP
              </span>
              <div className="flex gap-1">
                {Array.from({ length: gameState.lives }).map((_, i) => (
                  <PixelHeart key={i} />
                ))}
              </div>
            </div>
          </div>

          {/* Collectibles Count */}
          <div className="bg-[#2D2D34]/80 px-4 py-2 pixel-border">
            <div className="flex gap-3">
              <div className="flex items-center gap-1">
                <PixelHeart />
                <span 
                  className="text-white text-xs"
                  style={{ fontFamily: "'Press Start 2P', cursive" }}
                >
                  {gameState.hearts}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <PixelStar />
                <span 
                  className="text-white text-xs"
                  style={{ fontFamily: "'Press Start 2P', cursive" }}
                >
                  {gameState.stars}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <PixelGift />
                <span 
                  className="text-white text-xs"
                  style={{ fontFamily: "'Press Start 2P', cursive" }}
                >
                  {gameState.gifts}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pause Indicator */}
      {gameState.isPaused && (
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="bg-[#2D2D34] px-12 py-8 pixel-border">
            <h2 
              className="text-4xl text-[#FFD60A] text-center"
              style={{ 
                fontFamily: "'Press Start 2P', cursive",
                textShadow: '4px 4px 0 #000'
              }}
            >
              PAUSED
            </h2>
            <p 
              className="text-white text-center mt-4"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px' }}
            >
              PRESS ESC TO CONTINUE
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};
