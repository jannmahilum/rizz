import { motion } from 'framer-motion';

interface LivesNotificationModalProps {
  onContinue: () => void;
  levelNumber: number;
}

const PixelHeart = () => (
  <svg viewBox="0 0 16 16" className="w-8 h-8" style={{ imageRendering: 'pixelated' }}>
    <rect x="2" y="2" width="4" height="2" fill="#FF006E" />
    <rect x="10" y="2" width="4" height="2" fill="#FF006E" />
    <rect x="0" y="4" width="14" height="6" fill="#FF006E" />
    <rect x="2" y="10" width="10" height="2" fill="#FF006E" />
    <rect x="4" y="12" width="6" height="2" fill="#FF006E" />
    <rect x="6" y="14" width="2" height="2" fill="#FF006E" />
  </svg>
);

export const LivesNotificationModal: React.FC<LivesNotificationModalProps> = ({ 
  onContinue,
  levelNumber 
}) => {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        background: 'rgba(0, 0, 0, 0.8)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-[#FFF5E1] p-8 pixel-border max-w-lg mx-4 relative"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: 'spring', damping: 15 }}
      >
        {/* Header */}
        <motion.h2
          className="text-2xl text-[#2D2D34] text-center mb-6"
          style={{ 
            fontFamily: "'Press Start 2P', cursive",
            textShadow: '3px 3px 0 #FFD60A'
          }}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          LEVEL {levelNumber}
        </motion.h2>

        {/* Hearts Display */}
        <motion.div
          className="flex justify-center gap-4 mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', damping: 10 }}
        >
          <PixelHeart />
          <PixelHeart />
          <PixelHeart />
        </motion.div>

        {/* Message */}
        <motion.div
          className="bg-[#E0BBE4] p-6 pixel-border mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p
            className="text-[#2D2D34] text-center mb-4"
            style={{ 
              fontFamily: "'Press Start 2P', cursive",
              fontSize: '14px',
              lineHeight: '1.8'
            }}
          >
            You only have
            <span className="text-[#FF006E]"> 3 LIVES </span>
            to complete this level
          </p>
          <p
            className="text-[#6B4C6F] text-center"
            style={{ 
              fontFamily: "'Caveat', cursive",
              fontSize: '20px',
            }}
          >
            3 lives bcoz i awiwi you hehe
          </p>
        </motion.div>

        {/* Okay Button */}
        <motion.button
          onClick={onContinue}
          className="w-full bg-[#00F5FF] hover:bg-[#00D4E0] text-[#2D2D34] py-4 px-8 
                     pixel-btn border-0 rounded-none"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          OKAY
        </motion.button>

        {/* Decorative pixels */}
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#FFD60A]" />
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#FF006E]" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-[#00F5FF]" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#FFD60A]" />
      </motion.div>
    </motion.div>
  );
};
