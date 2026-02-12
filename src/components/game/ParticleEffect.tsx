import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: string;
  x: number;
  y: number;
  color: string;
}

interface ParticleEffectProps {
  particles: Particle[];
}

export const ParticleEffect: React.FC<ParticleEffectProps> = ({ particles }) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              backgroundColor: particle.color,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{
              scale: [0, 1, 0],
              opacity: [1, 1, 0],
              x: [(Math.random() - 0.5) * 100],
              y: [-50 - Math.random() * 50],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.8,
              ease: 'easeOut',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

// Hook to manage particles
export const useParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const createParticles = (x: number, y: number, color: string, count: number = 10) => {
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: `${Date.now()}-${i}`,
      x,
      y,
      color,
    }));

    setParticles(prev => [...prev, ...newParticles]);

    // Remove particles after animation
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.some(np => np.id === p.id)));
    }, 1000);
  };

  return { particles, createParticles };
};
