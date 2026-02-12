import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface CharacterSelectProps {
  onSelectCharacter: (character: 'cat' | 'dog') => void;
  onExit: () => void;
}

// White Cat with Black Tails
const WhiteCatBlackTail = ({ size = 160 }: { size?: number }) => (
  <svg 
    viewBox="0 0 32 32" 
    width={size} 
    height={size}
    style={{ imageRendering: 'pixelated' }}
  >
    {/* Tail - BLACK (render first so it's behind) - positioned on LEFT so when flipped it appears on right */}
    <rect x="2" y="18" width="6" height="4" fill="#1A1A1A" />
    <rect x="0" y="14" width="4" height="4" fill="#1A1A1A" />
    <rect x="0" y="12" width="2" height="4" fill="#1A1A1A" />
    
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
    
    {/* Outline for pixel look */}
    <rect x="8" y="6" width="16" height="1" fill="#AAAAAA" />
    <rect x="8" y="25" width="16" height="1" fill="#AAAAAA" />
  </svg>
);

// Gray Dog
const GrayDog = ({ size = 160 }: { size?: number }) => (
  <svg 
    viewBox="0 0 32 32" 
    width={size} 
    height={size}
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
    <rect x="12" y="14" width="8" height="6" fill="#D1D5DB" />
    <rect x="10" y="16" width="2" height="4" fill="#D1D5DB" />
    <rect x="20" y="16" width="2" height="4" fill="#D1D5DB" />
    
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
    <rect x="2" y="18" width="6" height="4" fill="#9CA3AF" />
    <rect x="0" y="20" width="2" height="2" fill="#9CA3AF" />
    
    {/* Outline for pixel look */}
    <rect x="8" y="6" width="16" height="1" fill="#707070" />
    <rect x="8" y="25" width="16" height="1" fill="#707070" />
  </svg>
);

export const CharacterSelect: React.FC<CharacterSelectProps> = ({ onSelectCharacter, onExit }) => {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{
        background: '#87CEEB',
        backgroundImage: `
          linear-gradient(180deg, #87CEEB 0%, #98D8C8 100%)
        `,
      }}
    >
      {/* Pixel ground */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-[#8B4513]">
        <div className="h-8 bg-[#228B22]" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #228B22 0px, #228B22 8px, #32CD32 8px, #32CD32 16px)',
        }} />
      </div>

      {/* Exit Button */}
      <Button
        onClick={onExit}
        className="absolute top-8 left-8 bg-[#FFD60A] hover:bg-[#FFE44D] text-[#2D2D34] text-sm px-6 py-3 
                   pixel-btn border-0 rounded-none z-20"
        style={{ fontFamily: "'Press Start 2P', cursive" }}
      >
        BACK
      </Button>

      {/* Title - positioned at top */}
      <motion.div
        className="text-center mb-4 w-full absolute top-8 left-0 right-0"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 
          className="text-5xl md:text-6xl text-[#2D2D34] drop-shadow-lg"
          style={{ 
            fontFamily: "'Press Start 2P', cursive",
            textShadow: '4px 4px 0 #6B4C6F, 6px 6px 0 rgba(0,0,0,0.2)'
          }}
        >
          SELECT PLAYER
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-5xl w-full">

        {/* Character Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* White Cat with Black Tail */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="bg-[#FFD60A] p-8 pixel-border mb-4 hover:bg-[#FFE44D] transition-colors cursor-pointer"
                 onClick={() => onSelectCharacter('cat')}>
              <motion.div
                animate={{
                  y: [0, -16, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <WhiteCatBlackTail size={200} />
              </motion.div>
            </div>
            <Button
              onClick={() => onSelectCharacter('cat')}
              className="bg-[#6B4C6F] hover:bg-[#8B6B9F] text-white text-lg px-8 py-4 
                         pixel-btn border-0 rounded-none"
              style={{ fontFamily: "'Press Start 2P', cursive" }}
            >
              RIZZ
            </Button>
          </motion.div>

          {/* Gray Dog */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="bg-[#FFD60A] p-8 pixel-border mb-4 hover:bg-[#FFE44D] transition-colors cursor-pointer"
                 onClick={() => onSelectCharacter('dog')}>
              <motion.div
                animate={{
                  y: [0, -16, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <GrayDog size={200} />
              </motion.div>
            </div>
            <Button
              onClick={() => onSelectCharacter('dog')}
              className="bg-[#6B4C6F] hover:bg-[#8B6B9F] text-white text-lg px-8 py-4 
                         pixel-btn border-0 rounded-none"
              style={{ fontFamily: "'Press Start 2P', cursive" }}
            >
              GRAY
            </Button>
          </motion.div>
        </div>

        {/* Instructions */}
        <motion.p
          className="text-center text-[#6B4C6F] text-xs"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.8 }}
        >
          Choose your character!
        </motion.p>
      </div>
    </div>
  );
};
