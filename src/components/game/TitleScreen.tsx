import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface TitleScreenProps {
  onStart: () => void;
}



// Pixel star decoration
const PixelStar = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 8 8" className={className} style={{ imageRendering: 'pixelated' }}>
    <rect x="3" y="0" width="2" height="2" fill="#FFD60A" />
    <rect x="0" y="3" width="2" height="2" fill="#FFD60A" />
    <rect x="6" y="3" width="2" height="2" fill="#FFD60A" />
    <rect x="3" y="6" width="2" height="2" fill="#FFD60A" />
    <rect x="2" y="2" width="4" height="4" fill="#FFD60A" />
  </svg>
);

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-8"
      style={{
        background: '#87CEEB',
        backgroundImage: `
          linear-gradient(180deg, #87CEEB 0%, #98D8C8 100%)
        `,
      }}
    >
      {/* Pixel clouds background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${i * 25}%`,
              top: `${20 + i * 10}%`,
            }}
            animate={{
              x: [0, 100, 0],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg viewBox="0 0 32 16" width="128" height="64" style={{ imageRendering: 'pixelated' }}>
              <rect x="8" y="8" width="16" height="8" fill="#FFFFFF" />
              <rect x="4" y="12" width="8" height="4" fill="#FFFFFF" />
              <rect x="20" y="12" width="8" height="4" fill="#FFFFFF" />
              <rect x="12" y="4" width="8" height="8" fill="#FFFFFF" />
            </svg>
          </motion.div>
        ))}
        
        {/* Floating pixel stars */}
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: '100%',
            }}
            animate={{
              y: [0, -800],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
          >
            <PixelStar className="w-6 h-6" />
          </motion.div>
        ))}
      </div>

      {/* Pixel ground */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-[#8B4513]">
        <div className="h-8 bg-[#228B22]" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #228B22 0px, #228B22 8px, #32CD32 8px, #32CD32 16px)',
        }} />
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        {/* Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <PixelStar className="w-12 h-12" />
            <h1 
              className="text-6xl md:text-7xl text-[#2D2D34] drop-shadow-lg"
              style={{ 
                fontFamily: "'Press Start 2P', cursive",
                textShadow: '4px 4px 0 #6B4C6F, 6px 6px 0 rgba(0,0,0,0.2)'
              }}
            >
              RIZZ ADVENTURE
            </h1>
            <PixelStar className="w-12 h-12" />
          </div>
          
          <motion.p
            className="text-xl md:text-2xl text-[#2D2D34] mt-4"
            style={{ fontFamily: "'Press Start 2P', cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Play with me, Coi!
          </motion.p>
        </motion.div>



        {/* Start Button - Pixel Style */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Button
            onClick={onStart}
            className="bg-[#FFD60A] hover:bg-[#FFE44D] text-[#2D2D34] text-xl px-12 py-6 
                       pixel-btn border-0 rounded-none"
            style={{ fontFamily: "'Press Start 2P', cursive" }}
          >
            START
          </Button>
        </motion.div>

        {/* Fun tagline */}
        <motion.p
          className="text-center mt-8 text-[#2D2D34] text-sm"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Press START to begin!
        </motion.p>

        {/* Controls hint */}
        <motion.div
          className="text-center mt-4 text-[#6B4C6F] text-xs"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.8 }}
        >
          ARROWS to move • SPACE to jump
        </motion.div>
      </div>
    </div>
  );
};
