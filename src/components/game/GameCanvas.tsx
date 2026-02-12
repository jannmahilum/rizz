import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Level, Player as PlayerType, GameState, Platform as PlatformType } from '@/types/game';
import { Player } from './Player';
import { Platform } from './Platform';
import { Collectible } from './Collectible';
import { Obstacle } from './Obstacle';
import { HUD } from './HUD';
import { SurpriseModal } from './SurpriseModal';
import { GameOverModal } from './GameOverModal';
import { ParticleEffect, useParticles } from './ParticleEffect';
import { useKeyboard } from '@/hooks/useKeyboard';
import { useGameLoop } from '@/hooks/useGameLoop';
import {
  checkPlatformCollision,
  checkCollectibleCollision,
  checkObstacleCollision,
  checkGoalCollision,
} from '@/utils/collision';
import {
  GRAVITY,
  JUMP_FORCE,
  MOVE_SPEED,
  MAX_FALL_SPEED,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
} from '@/constants/game';

interface GameCanvasProps {
  level: Level;
  onLevelComplete: () => void;
  onReturnToHub: () => void;
  isLastLevel: boolean;
  character: 'cat' | 'dog';
  currentLevelIndex: number;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  level,
  onLevelComplete,
  onReturnToHub,
  isLastLevel,
  character,
  currentLevelIndex,
}) => {
  const { keysRef, pauseToggle } = useKeyboard();
  const { particles, createParticles } = useParticles();
  const [platforms, setPlatforms] = useState<PlatformType[]>(level.platforms);
  const [collectibles, setCollectibles] = useState(level.collectibles);
  const [hitObstacleId, setHitObstacleId] = useState<string | null>(null);
  const lastJumpTime = useRef(0);
  const lastGroundTime = useRef(Date.now());
  const crumblingTimers = useRef<Map<string, number>>(new Map());
  const currentlyFalling = useRef(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Auto-focus canvas for keyboard input
  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.focus();
    }
  }, []);

  const [player, setPlayer] = useState<PlayerType>({
    x: level.startPosition.x,
    y: level.startPosition.y,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    velocityX: 0,
    velocityY: 0,
    isJumping: false,
    facingRight: true,
    lives: 3,
    character: character,
  });

  const [gameState, setGameState] = useState<GameState>({
    currentLevel: currentLevelIndex,
    lives: 3,
    score: 0,
    hearts: 0,
    stars: 0,
    gifts: 0,
    isPaused: false,
    showSurprise: false,
    showLevelComplete: false,
  });

  // Reset showSurprise and player position when level changes
  useEffect(() => {
    setGameState(prev => ({ ...prev, showSurprise: false }));
    setPlayer(prev => ({
      ...prev,
      x: level.startPosition.x,
      y: level.startPosition.y,
      velocityX: 0,
      velocityY: 0,
      isJumping: false,
    }));
  }, [level.id]);



  const [showGameOver, setShowGameOver] = useState(false);

  // Handle pause
  useEffect(() => {
    setGameState(prev => ({ ...prev, isPaused: pauseToggle }));
  }, [pauseToggle]);

  // Update moving platforms
  useEffect(() => {
    const interval = setInterval(() => {
      setPlatforms(prevPlatforms =>
        prevPlatforms.map(platform => {
          if (platform.type === 'moving' && platform.moveSpeed && platform.moveRange && platform.startX !== undefined) {
            const offset = Math.sin(Date.now() / 1000) * platform.moveRange;
            return { ...platform, x: platform.startX + offset };
          }
          return platform;
        })
      );
    }, 16);

    return () => clearInterval(interval);
  }, []);

  const gameLoop = useCallback(
    (deltaTime: number) => {
      setPlayer(prevPlayer => {
        let newPlayer = { ...prevPlayer };
        const keys = keysRef.current;

        // Horizontal movement
        if (keys.left) {
          newPlayer.velocityX = -MOVE_SPEED;
          newPlayer.facingRight = false;
        } else if (keys.right) {
          newPlayer.velocityX = MOVE_SPEED;
          newPlayer.facingRight = true;
        } else {
          newPlayer.velocityX *= 0.8; // Friction
        }

        // Jump - only when on ground or within coyote time
        const timeSinceGround = Date.now() - lastGroundTime.current;
        const canJump = !newPlayer.isJumping || timeSinceGround < 150;
        if (keys.jump) {
          console.log('Jump check:', { canJump, isJumping: newPlayer.isJumping, timeSinceGround });
          if (canJump) {
            newPlayer.velocityY = JUMP_FORCE;
            newPlayer.isJumping = true;
            lastGroundTime.current = 0; // Reset to prevent double-jump
          }
        }

        // Apply gravity
        newPlayer.velocityY += GRAVITY;
        if (newPlayer.velocityY > MAX_FALL_SPEED) {
          newPlayer.velocityY = MAX_FALL_SPEED;
        }

        // Update position
        newPlayer.x += newPlayer.velocityX;
        newPlayer.y += newPlayer.velocityY;

        // Bounds checking
        if (newPlayer.x < 0) newPlayer.x = 0;
        if (newPlayer.x + newPlayer.width > CANVAS_WIDTH) {
          newPlayer.x = CANVAS_WIDTH - newPlayer.width;
        }

        // Platform collision
        let onGround = false;
        platforms.forEach(platform => {
          if (platform.crumbled) return;

          const collision = checkPlatformCollision(newPlayer, platform);

          if (collision === 'top') {
            newPlayer.y = platform.y - newPlayer.height;
            newPlayer.velocityY = 0;
            newPlayer.isJumping = false;
            onGround = true;
            lastGroundTime.current = Date.now();

            // Handle bouncy platforms
            if (platform.type === 'bouncy') {
              newPlayer.velocityY = JUMP_FORCE * 1.5;
            }

            // Handle crumbling platforms
            if (platform.type === 'crumbling') {
              const timerId = crumblingTimers.current.get(platform.id);
              if (!timerId) {
                const id = window.setTimeout(() => {
                  setPlatforms(prev =>
                    prev.map(p => (p.id === platform.id ? { ...p, crumbled: true } : p))
                  );
                  crumblingTimers.current.delete(platform.id);
                }, 500);
                crumblingTimers.current.set(platform.id, id);
              }
            }
          } else if (collision === 'bottom') {
            newPlayer.y = platform.y + platform.height;
            newPlayer.velocityY = 0;
          } else if (collision === 'left' || collision === 'right') {
            newPlayer.x = prevPlayer.x;
            newPlayer.velocityX = 0;
          }
        });

        // Fall off screen - respawn
        if (newPlayer.y > CANVAS_HEIGHT) {
          if (!currentlyFalling.current) {
            currentlyFalling.current = true;
            setGameState(prev => {
              const newLives = prev.lives - 1;
              if (newLives <= 0) {
                // Game over
                setShowGameOver(true);
                return { ...prev, lives: 0 };
              }
              return { ...prev, lives: newLives };
            });
          }
          newPlayer.x = level.startPosition.x;
          newPlayer.y = level.startPosition.y;
          newPlayer.velocityX = 0;
          newPlayer.velocityY = 0;
        } else {
          // Reset flag when player is back on screen
          currentlyFalling.current = false;
        }

        // Collectible collision
        collectibles.forEach(collectible => {
          if (!collectible.collected && checkCollectibleCollision(newPlayer, collectible)) {
            setCollectibles(prev =>
              prev.map(c => (c.id === collectible.id ? { ...c, collected: true } : c))
            );
            
            // Create particle effect
            const particleColor = 
              collectible.type === 'heart' ? '#FF006E' : 
              collectible.type === 'star' ? '#FFD60A' : 
              '#00F5FF';
            createParticles(collectible.x, collectible.y, particleColor, 15);
            
            setGameState(prev => ({
              ...prev,
              hearts: collectible.type === 'heart' ? prev.hearts + 1 : prev.hearts,
              stars: collectible.type === 'star' ? prev.stars + 1 : prev.stars,
              gifts: collectible.type === 'gift' ? prev.gifts + 1 : prev.gifts,
            }));
          }
        });

        // Obstacle collision
        level.obstacles.forEach(obstacle => {
          if (checkObstacleCollision(newPlayer, obstacle)) {
            setHitObstacleId(obstacle.id);
            setTimeout(() => setHitObstacleId(null), 2000);
            
            // Knockback
            newPlayer.velocityX = -newPlayer.velocityX * 2;
            newPlayer.velocityY = JUMP_FORCE * 0.5;
          }
        });

        // Goal collision
        if (checkGoalCollision(newPlayer, level.goalPosition)) {
          setGameState(prev => ({ ...prev, showSurprise: true }));
        }

        return newPlayer;
      });
    },
    [keysRef, platforms, collectibles, level]
  );

  useGameLoop(gameLoop, gameState.isPaused || gameState.showSurprise || showGameOver);

  const handlePlayAgain = () => {
    // Reset game state
    setGameState(prev => ({ ...prev, lives: 3 }));
    setPlayer({
      x: level.startPosition.x,
      y: level.startPosition.y,
      width: PLAYER_WIDTH,
      height: PLAYER_HEIGHT,
      velocityX: 0,
      velocityY: 0,
      isJumping: false,
      facingRight: true,
      lives: 3,
      character: character,
    });
    setCollectibles(level.collectibles);
    setPlatforms(level.platforms);
    setShowGameOver(false);
  };

  return (
    <>
      <div
        ref={canvasRef}
        tabIndex={0}
        className="relative overflow-hidden outline-none"
        style={{
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          background: level.backgroundColor,
        }}
      >
        {/* Background decoration - Pixel style clouds */}
        <div className="absolute inset-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${i * 20 - 10}%`,
                top: `${10 + (i % 3) * 15}%`,
              }}
              animate={{
                x: [0, 50, 0],
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <svg viewBox="0 0 32 16" width="80" height="40" style={{ imageRendering: 'pixelated', opacity: 0.5 }}>
                <rect x="8" y="8" width="16" height="8" fill="#FFFFFF" />
                <rect x="4" y="12" width="8" height="4" fill="#FFFFFF" />
                <rect x="20" y="12" width="8" height="4" fill="#FFFFFF" />
                <rect x="12" y="4" width="8" height="8" fill="#FFFFFF" />
              </svg>
            </motion.div>
          ))}
        </div>

        {/* Platforms */}
        {platforms.map(platform => (
          <Platform key={platform.id} platform={platform} />
        ))}

        {/* Collectibles */}
        {collectibles.map(collectible => (
          <Collectible key={collectible.id} collectible={collectible} />
        ))}

        {/* Obstacles */}
        {level.obstacles.map(obstacle => (
          <Obstacle
            key={obstacle.id}
            obstacle={obstacle}
            showMessage={hitObstacleId === obstacle.id}
          />
        ))}

        {/* Goal - Pixel Flag */}
        <motion.div
          className="absolute flex flex-col items-center"
          style={{
            left: level.goalPosition.x - 25,
            top: level.goalPosition.y - 50,
          }}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 32 48" width="48" height="72" style={{ imageRendering: 'pixelated' }}>
            {/* Flag pole */}
            <rect x="4" y="0" width="4" height="48" fill="#8B4513" />
            {/* Flag */}
            <rect x="8" y="4" width="20" height="16" fill="#00F5FF" />
            <rect x="12" y="8" width="4" height="4" fill="#FFFFFF" />
            <rect x="20" y="8" width="4" height="4" fill="#FFFFFF" />
            {/* Pole top */}
            <rect x="2" y="0" width="8" height="4" fill="#FFD60A" />
          </svg>
          <span 
            className="text-[#2D2D34] text-xs mt-1"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '8px' }}
          >
            GOAL
          </span>
        </motion.div>

        {/* Player */}
        <Player player={player} />

        {/* Particle Effects */}
        <ParticleEffect particles={particles} />

        {/* HUD */}
        <HUD gameState={gameState} />
      </div>

      {/* Surprise Modal */}
      <AnimatePresence>
        {gameState.showSurprise && (
          <SurpriseModal
            surprise={level.surprise}
            onClose={() => setGameState(prev => ({ ...prev, showSurprise: false }))}
            onNextLevel={onLevelComplete}
            onReturnToHub={onReturnToHub}
            isLastLevel={isLastLevel}
            backgroundColor={level.backgroundColor}
          />
        )}
      </AnimatePresence>

      {/* Game Over Modal */}
      <AnimatePresence>
        {showGameOver && (
          <GameOverModal
            onPlayAgain={handlePlayAgain}
            onExit={onReturnToHub}
          />
        )}
      </AnimatePresence>
    </>
  );
};
