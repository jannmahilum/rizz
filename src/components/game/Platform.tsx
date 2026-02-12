import { motion } from 'framer-motion';
import { Platform as PlatformType } from '@/types/game';

interface PlatformProps {
  platform: PlatformType;
}

export const Platform: React.FC<PlatformProps> = ({ platform }) => {
  const getPlatformStyle = () => {
    switch (platform.type) {
      case 'bouncy':
        return {
          bg: '#00F5FF',
          top: '#7FFFD4',
          side: '#008B8B',
        };
      case 'crumbling':
        return platform.crumbled 
          ? { bg: '#808080', top: '#A9A9A9', side: '#505050' }
          : { bg: '#FFD60A', top: '#FFEB3B', side: '#DAA520' };
      case 'moving':
        return {
          bg: '#FF006E',
          top: '#FF69B4',
          side: '#C71585',
        };
      default:
        return {
          bg: '#8B4513',
          top: '#228B22',
          side: '#654321',
        };
    }
  };

  const colors = getPlatformStyle();

  return (
    <motion.div
      className="absolute"
      style={{
        left: platform.x,
        top: platform.y,
        width: platform.width,
        height: platform.height,
        imageRendering: 'pixelated',
      }}
      animate={
        platform.type === 'crumbling' && platform.crumbled
          ? { y: platform.y + 500, opacity: 0 }
          : {}
      }
      transition={{ duration: 0.5 }}
    >
      {/* Pixel art platform */}
      <svg 
        viewBox={`0 0 ${platform.width} ${platform.height}`} 
        className="w-full h-full"
        style={{ imageRendering: 'pixelated' }}
        preserveAspectRatio="none"
      >
        {/* Main block */}
        <rect x="0" y="4" width={platform.width} height={platform.height - 4} fill={colors.bg} />
        
        {/* Top grass/surface layer */}
        <rect x="0" y="0" width={platform.width} height="8" fill={colors.top} />
        
        {/* Pixel texture details */}
        {Array.from({ length: Math.floor(platform.width / 16) }).map((_, i) => (
          <g key={i}>
            <rect x={i * 16 + 4} y="4" width="4" height="4" fill={colors.side} opacity="0.5" />
            <rect x={i * 16 + 12} y="12" width="4" height="4" fill={colors.side} opacity="0.3" />
          </g>
        ))}
        
        {/* Border/shadow effect */}
        <rect x="0" y={platform.height - 4} width={platform.width} height="4" fill={colors.side} />
      </svg>
    </motion.div>
  );
};
