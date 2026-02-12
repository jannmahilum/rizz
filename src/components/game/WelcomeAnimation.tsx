import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface WelcomeAnimationProps {
  onComplete: () => void;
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

export const WelcomeAnimation: React.FC<WelcomeAnimationProps> = ({ onComplete }) => {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        background: '#87CEEB',
        backgroundImage: 'linear-gradient(180deg, #87CEEB 0%, #98D8C8 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative max-w-3xl w-full mx-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.6, delay: 0.2 }}
      >
        {/* Corner decorations with pixel stars */}
        <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#2D2D34] border-4 border-[#6B4C6F] flex items-center justify-center">
          <PixelStar className="w-6 h-6" />
        </div>
        <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#2D2D34] border-4 border-[#6B4C6F] flex items-center justify-center">
          <PixelStar className="w-6 h-6" />
        </div>
        <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#2D2D34] border-4 border-[#6B4C6F] flex items-center justify-center">
          <PixelStar className="w-6 h-6" />
        </div>
        <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-[#2D2D34] border-4 border-[#6B4C6F] flex items-center justify-center">
          <PixelStar className="w-6 h-6" />
        </div>

        {/* Main dialog box */}
        <div className="relative border-8 border-[#2D2D34] bg-gradient-to-b from-[#FFF5E1] to-[#FFE5EC]">
          {/* Top trim */}
          <div className="h-3 bg-[#6B4C6F] border-b-2 border-[#2D2D34]" />
          
          {/* Content area */}
          <div className="px-12 py-10">
            <p 
              className="text-[#2D2D34] text-lg leading-relaxed mb-8"
              style={{
                fontFamily: "'Press Start 2P', cursive",
                textShadow: '2px 2px 0 rgba(0,0,0,0.1)',
                lineHeight: '1.8',
              }}
            >
              Meow! I made this purr-fectly special game just for you, Coi, because u're absolutely claw-some. Jump, collect, and unlock every level for a surprise in the end. Ready to start this adventure with me?
            </p>
            <p 
              className="text-[#2D2D34] text-xl text-right mt-4"
              style={{
                fontFamily: "'Press Start 2P', cursive",
                textShadow: '2px 2px 0 rgba(0,0,0,0.1)',
              }}
            >
              -rizz
            </p>

            {/* Buttons */}
            <div className="flex gap-4 justify-end">
              <Button
                onClick={onComplete}
                className="px-8 py-3 text-lg font-bold border-4 border-[#2D2D34] rounded-none hover:brightness-110 transition-all pixel-btn"
                style={{
                  fontFamily: "'Press Start 2P', cursive",
                  backgroundColor: '#FFD60A',
                  color: '#2D2D34',
                  boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
                }}
              >
                LET'S GO!
              </Button>
            </div>
          </div>

          {/* Bottom trim */}
          <div className="h-3 bg-[#6B4C6F] border-t-2 border-[#2D2D34]" />
        </div>
      </motion.div>
    </motion.div>
  );
};
