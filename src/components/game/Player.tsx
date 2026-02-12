import { motion } from 'framer-motion';
import { Player as PlayerType } from '@/types/game';

interface PlayerProps {
  player: PlayerType;
}

export const Player: React.FC<PlayerProps> = ({ player }) => {
  const characterType = player.character || 'cat';
  
  return (
    <motion.div
      className="absolute pixel-art"
      style={{
        left: player.x,
        top: player.y,
        width: player.width,
        height: player.height,
      }}
      animate={{
        scaleX: player.facingRight ? 1 : -1,
      }}
      transition={{ duration: 0.1 }}
    >
      {characterType === 'cat' ? (
        /* Pixel Art Rizz the Cat - White cat with black tail */
        <svg 
          viewBox="0 0 32 32" 
          className="w-full h-full"
          style={{ imageRendering: 'pixelated' }}
        >
          {/* Tail - BLACK (render first so it's behind) - positioned on LEFT so when flipped it appears on right */}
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
      ) : (
        /* Pixel Art Gray the Dog - Ash gray dog */
        <svg 
          viewBox="0 0 32 32" 
          className="w-full h-full"
          style={{ imageRendering: 'pixelated' }}
        >
          {/* Dog body - ash gray */}
          <rect x="8" y="14" width="16" height="12" fill="#9CA3AF" />
          <rect x="6" y="16" width="2" height="8" fill="#9CA3AF" />
          <rect x="24" y="16" width="2" height="8" fill="#9CA3AF" />
          
          {/* Dog head - ash gray */}
          <rect x="8" y="6" width="16" height="10" fill="#9CA3AF" />
          <rect x="6" y="10" width="2" height="6" fill="#9CA3AF" />
          <rect x="24" y="10" width="2" height="6" fill="#9CA3AF" />
          
          {/* Floppy ears - darker ash gray */}
          <rect x="4" y="8" width="4" height="8" fill="#6B7280" />
          <rect x="24" y="8" width="4" height="8" fill="#6B7280" />
          <rect x="2" y="12" width="2" height="6" fill="#6B7280" />
          <rect x="28" y="12" width="2" height="6" fill="#6B7280" />
          
          {/* Eyes - cute pixel eyes */}
          <rect x="10" y="9" width="4" height="4" fill="#2D2D34" />
          <rect x="18" y="9" width="4" height="4" fill="#2D2D34" />
          <rect x="12" y="9" width="2" height="2" fill="#FFFFFF" />
          <rect x="20" y="9" width="2" height="2" fill="#FFFFFF" />
          
          {/* Snout - lighter ash gray */}
          <rect x="12" y="14" width="8" height="6" fill="#C0C0C0" />
          <rect x="10" y="16" width="2" height="4" fill="#C0C0C0" />
          <rect x="20" y="16" width="2" height="4" fill="#C0C0C0" />
          
          {/* Nose - black */}
          <rect x="14" y="14" width="4" height="3" fill="#1A1A1A" />
          
          {/* Mouth */}
          <rect x="15" y="17" width="1" height="2" fill="#2D2D34" />
          <rect x="16" y="17" width="1" height="2" fill="#2D2D34" />
          
          {/* Tongue - pink */}
          <rect x="15" y="19" width="2" height="2" fill="#FFB6C1" />
          
          {/* Legs - ash gray */}
          <rect x="10" y="26" width="4" height="4" fill="#9CA3AF" />
          <rect x="18" y="26" width="4" height="4" fill="#9CA3AF" />
          
          {/* Paws - darker ash gray */}
          <rect x="10" y="28" width="4" height="2" fill="#6B7280" />
          <rect x="18" y="28" width="4" height="2" fill="#6B7280" />
          
          {/* Tail - wagging */}
          <rect x="2" y="18" width="6" height="4" fill="#6B7280" />
          <rect x="0" y="20" width="2" height="2" fill="#6B7280" />
          
          {/* Outline for pixel look */}
          <rect x="8" y="6" width="16" height="1" fill="#707070" />
          <rect x="8" y="25" width="16" height="1" fill="#707070" />
        </svg>
      )}
    </motion.div>
  );
};
