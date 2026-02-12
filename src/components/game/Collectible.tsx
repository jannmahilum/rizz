import { motion, AnimatePresence } from 'framer-motion';
import { Collectible as CollectibleType } from '@/types/game';

interface CollectibleProps {
  collectible: CollectibleType;
}

// Pixel art heart
const PixelHeart = () => (
  <svg viewBox="0 0 16 16" className="w-6 h-6" style={{ imageRendering: 'pixelated' }}>
    <rect x="2" y="2" width="4" height="4" fill="#FF006E" />
    <rect x="10" y="2" width="4" height="4" fill="#FF006E" />
    <rect x="0" y="4" width="4" height="4" fill="#FF006E" />
    <rect x="4" y="4" width="4" height="4" fill="#FF006E" />
    <rect x="8" y="4" width="4" height="4" fill="#FF006E" />
    <rect x="12" y="4" width="4" height="4" fill="#FF006E" />
    <rect x="0" y="8" width="4" height="4" fill="#FF006E" />
    <rect x="4" y="8" width="4" height="4" fill="#FF006E" />
    <rect x="8" y="8" width="4" height="4" fill="#FF006E" />
    <rect x="12" y="8" width="4" height="4" fill="#FF006E" />
    <rect x="2" y="12" width="4" height="4" fill="#FF006E" />
    <rect x="6" y="12" width="4" height="4" fill="#FF006E" />
    <rect x="10" y="12" width="4" height="4" fill="#FF006E" />
    <rect x="6" y="14" width="4" height="2" fill="#FF006E" />
    {/* Highlight */}
    <rect x="2" y="4" width="2" height="2" fill="#FF69B4" />
  </svg>
);

// Pixel art star
const PixelStar = () => (
  <svg viewBox="0 0 16 16" className="w-6 h-6" style={{ imageRendering: 'pixelated' }}>
    <rect x="6" y="0" width="4" height="4" fill="#FFD60A" />
    <rect x="4" y="4" width="8" height="4" fill="#FFD60A" />
    <rect x="0" y="6" width="16" height="4" fill="#FFD60A" />
    <rect x="2" y="10" width="4" height="4" fill="#FFD60A" />
    <rect x="10" y="10" width="4" height="4" fill="#FFD60A" />
    <rect x="0" y="12" width="4" height="4" fill="#FFD60A" />
    <rect x="12" y="12" width="4" height="4" fill="#FFD60A" />
    {/* Highlight */}
    <rect x="6" y="2" width="2" height="2" fill="#FFEB3B" />
  </svg>
);

// Pixel art gift box
const PixelGift = () => (
  <svg viewBox="0 0 16 16" className="w-6 h-6" style={{ imageRendering: 'pixelated' }}>
    {/* Ribbon top */}
    <rect x="6" y="0" width="4" height="4" fill="#FF006E" />
    {/* Box top */}
    <rect x="2" y="4" width="12" height="4" fill="#00F5FF" />
    <rect x="6" y="4" width="4" height="4" fill="#FF006E" />
    {/* Box bottom */}
    <rect x="4" y="8" width="8" height="8" fill="#00F5FF" />
    <rect x="6" y="8" width="4" height="8" fill="#FF006E" />
    {/* Highlight */}
    <rect x="4" y="8" width="2" height="2" fill="#7FFFD4" />
  </svg>
);

export const Collectible: React.FC<CollectibleProps> = ({ collectible }) => {
  if (collectible.collected) return null;

  const getIcon = () => {
    switch (collectible.type) {
      case 'heart':
        return <PixelHeart />;
      case 'star':
        return <PixelStar />;
      case 'gift':
        return <PixelGift />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="absolute flex items-center justify-center"
        style={{
          left: collectible.x - 12,
          top: collectible.y - 12,
          width: 24,
          height: 24,
          imageRendering: 'pixelated',
        }}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {getIcon()}
      </motion.div>
    </AnimatePresence>
  );
};
