import { motion } from 'framer-motion';
import { Obstacle as ObstacleType } from '@/types/game';

interface ObstacleProps {
  obstacle: ObstacleType;
  showMessage: boolean;
}

// Pixel art spike/enemy
const PixelSpike = ({ width, height }: { width: number; height: number }) => (
  <svg 
    viewBox="0 0 32 32" 
    width={width} 
    height={height}
    style={{ imageRendering: 'pixelated' }}
    preserveAspectRatio="none"
  >
    {/* Angry face enemy */}
    <rect x="4" y="8" width="24" height="20" fill="#DC143C" />
    <rect x="8" y="4" width="16" height="4" fill="#DC143C" />
    {/* Eyes - angry */}
    <rect x="8" y="12" width="6" height="6" fill="#FFFFFF" />
    <rect x="18" y="12" width="6" height="6" fill="#FFFFFF" />
    <rect x="10" y="14" width="4" height="4" fill="#2D2D34" />
    <rect x="20" y="14" width="4" height="4" fill="#2D2D34" />
    {/* Angry eyebrows */}
    <rect x="6" y="10" width="8" height="2" fill="#2D2D34" />
    <rect x="18" y="10" width="8" height="2" fill="#2D2D34" />
    {/* Mouth */}
    <rect x="10" y="22" width="12" height="4" fill="#2D2D34" />
    <rect x="12" y="22" width="2" height="2" fill="#FFFFFF" />
    <rect x="18" y="22" width="2" height="2" fill="#FFFFFF" />
  </svg>
);

export const Obstacle: React.FC<ObstacleProps> = ({ obstacle, showMessage }) => {
  const getContent = () => {
    switch (obstacle.type) {
      case 'nope':
        return 'NOPE';
      case 'no':
        return 'NO';
      case 'emoji':
        return obstacle.message || '😤';
    }
  };

  return (
    <>
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: obstacle.x,
          top: obstacle.y,
          width: obstacle.width,
          height: obstacle.height,
          imageRendering: 'pixelated',
        }}
      >
        <PixelSpike width={obstacle.width} height={obstacle.height} />
        <span 
          className="absolute text-white text-xs font-bold"
          style={{ 
            fontFamily: "'Press Start 2P', cursive",
            textShadow: '2px 2px 0 #000'
          }}
        >
          {obstacle.type !== 'emoji' ? getContent() : ''}
        </span>
      </div>

      {showMessage && obstacle.message && (
        <motion.div
          className="absolute bg-white px-3 py-2 text-[#2D2D34] font-bold pixel-border"
          style={{
            left: obstacle.x + obstacle.width / 2,
            top: obstacle.y - 50,
            transform: 'translateX(-50%)',
            whiteSpace: 'nowrap',
            fontFamily: "'Press Start 2P', cursive",
            fontSize: '10px',
          }}
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          {obstacle.message}
        </motion.div>
      )}
    </>
  );
};
