import { motion } from 'framer-motion';

interface GameOverModalProps {
  onPlayAgain: () => void;
  onExit: () => void;
}

const BrokenHeart = () => (
  <svg viewBox="0 0 24 24" className="w-16 h-16" style={{ imageRendering: 'pixelated' }}>
    <rect x="4" y="4" width="6" height="3" fill="#FF006E" />
    <rect x="14" y="4" width="6" height="3" fill="#FF006E" />
    <rect x="2" y="7" width="20" height="8" fill="#FF006E" />
    <rect x="4" y="15" width="16" height="3" fill="#FF006E" />
    <rect x="8" y="18" width="8" height="3" fill="#FF006E" />
    <rect x="10" y="21" width="4" height="2" fill="#FF006E" />
    {/* Crack effect */}
    <rect x="11" y="4" width="2" height="20" fill="#2D2D34" />
    <rect x="9" y="10" width="2" height="2" fill="#2D2D34" />
    <rect x="13" y="14" width="2" height="2" fill="#2D2D34" />
  </svg>
);

export const GameOverModal: React.FC<GameOverModalProps> = ({ 
  onPlayAgain,
  onExit 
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
          className="text-3xl text-[#FF006E] text-center mb-6"
          style={{ 
            fontFamily: "'Press Start 2P', cursive",
            textShadow: '3px 3px 0 #2D2D34'
          }}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          GAME OVER
        </motion.h2>

        {/* Broken Heart Display */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', damping: 10 }}
        >
          <BrokenHeart />
        </motion.div>

        {/* Message */}
        <motion.div
          className="bg-[#FFE5EC] p-6 pixel-border mb-6"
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
            You already lost your
            <span className="text-[#FF006E]"> 3 LIVES</span>
          </p>
          <p
            className="text-[#6B4C6F] text-center"
            style={{ 
              fontFamily: "'Caveat', cursive",
              fontSize: '20px',
            }}
          >
            HAHAHAHAHAHA
          </p>
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-4">
          <motion.button
            onClick={onPlayAgain}
            className="flex-1 bg-[#00F5FF] hover:bg-[#00D4E0] text-[#2D2D34] py-4 px-6 
                       pixel-btn border-0 rounded-none"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '12px' }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            PLAY AGAIN
          </motion.button>
          
          <motion.button
            onClick={onExit}
            className="flex-1 bg-[#6B4C6F] hover:bg-[#8B6C8F] text-white py-4 px-6 
                       pixel-btn border-0 rounded-none"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '12px' }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            EXIT
          </motion.button>
        </div>

        {/* Decorative pixels */}
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#FF006E]" />
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#2D2D34]" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-[#2D2D34]" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#FF006E]" />
      </motion.div>
    </motion.div>
  );
};
