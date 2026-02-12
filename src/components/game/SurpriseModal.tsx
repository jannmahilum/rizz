import { motion } from 'framer-motion';
import { Surprise } from '@/types/game';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

interface SurpriseModalProps {
  surprise: Surprise;
  onClose: () => void;
  onNextLevel: () => void;
  onReturnToHub: () => void;
  isLastLevel: boolean;
  backgroundColor?: string;
}

// Pixel star decoration
const PixelStar = ({ color = '#FFD60A' }: { color?: string }) => (
  <svg viewBox="0 0 8 8" className="w-8 h-8" style={{ imageRendering: 'pixelated' }}>
    <rect x="3" y="0" width="2" height="2" fill={color} />
    <rect x="0" y="3" width="2" height="2" fill={color} />
    <rect x="6" y="3" width="2" height="2" fill={color} />
    <rect x="3" y="6" width="2" height="2" fill={color} />
    <rect x="2" y="2" width="4" height="4" fill={color} />
  </svg>
);

// Pixel trophy
const PixelTrophy = () => (
  <svg viewBox="0 0 32 32" className="w-20 h-20" style={{ imageRendering: 'pixelated' }}>
    {/* Trophy cup */}
    <rect x="10" y="8" width="12" height="10" fill="#FFD60A" />
    {/* Handles */}
    <rect x="6" y="10" width="4" height="4" fill="#FFD60A" />
    <rect x="22" y="10" width="4" height="4" fill="#FFD60A" />
    {/* Base */}
    <rect x="12" y="18" width="8" height="2" fill="#FFD60A" />
    <rect x="10" y="20" width="12" height="2" fill="#FFD60A" />
    <rect x="8" y="22" width="16" height="4" fill="#FFD60A" />
    {/* Details */}
    <rect x="14" y="12" width="4" height="2" fill="#FFFFFF" />
  </svg>
);

export const SurpriseModal: React.FC<SurpriseModalProps> = ({
  surprise,
  onClose,
  onNextLevel,
  onReturnToHub,
  isLastLevel,
  backgroundColor = '#87CEEB',
}) => {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        background: backgroundColor,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Pixel Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: -20,
              }}
              animate={{
                y: ['0vh', '120vh'],
                x: [0, (Math.random() - 0.5) * 100],
                rotate: [0, 360],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 0.5,
                ease: 'linear',
              }}
            >
              <svg 
                viewBox="0 0 4 4" 
                width="12" 
                height="12" 
                style={{ imageRendering: 'pixelated' }}
              >
                <rect 
                  x="0" 
                  y="0" 
                  width="4" 
                  height="4" 
                  fill={['#FF006E', '#00F5FF', '#FFD60A', '#32CD32'][Math.floor(Math.random() * 4)]} 
                />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        className="bg-[#FFF5E1] p-4 pixel-border max-w-sm mx-4 relative"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: 'spring', damping: 15 }}
      >
        <div className="p-4 md:p-6">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <PixelStar />
            <h2 
              className="text-2xl text-[#2D2D34] text-center"
              style={{ 
                fontFamily: "'Press Start 2P', cursive",
                textShadow: '3px 3px 0 #FFD60A'
              }}
            >
              {surprise.title}
            </h2>
            <PixelStar />
          </div>

          {/* Trophy icon */}
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <PixelTrophy />
            </motion.div>
          </div>

          {/* Content */}
          <div className="bg-[#E0BBE4] p-6 pixel-border mb-6"
            style={{
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)'
            }}
          >
            {surprise.type === 'message' && (
              <p 
                className="text-[#2D2D34] leading-relaxed text-center"
                style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px', lineHeight: '1.8' }}
              >
                {surprise.content}
              </p>
            )}

            {surprise.type === 'meme' && (
              <div className="flex flex-col items-center gap-4">
                <img
                  src={surprise.content}
                  alt="Surprise"
                  className="max-w-full h-auto pixel-border"
                  style={{ imageRendering: 'pixelated' }}
                />
                <p 
                  className="text-[#2D2D34] text-center"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '8px' }}
                >
                  NICE!
                </p>
              </div>
            )}

            {surprise.type === 'animation' && (
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <PixelTrophy />
                </motion.div>
                <p 
                  className="text-[#2D2D34] leading-relaxed text-center"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', lineHeight: '2' }}
                >
                  {surprise.content}
                </p>
              </div>
            )}
          </div>

           {/* Actions */}
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button
               onClick={() => {
                 onNextLevel();
                 onReturnToHub();
               }}
               className="bg-[#00F5FF] hover:bg-[#00CED1] text-[#2D2D34] px-8 py-4 pixel-btn border-0 rounded-none"
               style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px' }}
             >
               LEVEL SELECT
             </Button>
           </div>

          {isLastLevel && (
            <motion.p
              className="mt-6 text-center text-[#FFD60A]"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              YOU WIN! GOOD JOB!
            </motion.p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
