import { Player, Platform, Collectible, Obstacle } from '@/types/game';

export const checkCollision = (
  rect1: { x: number; y: number; width: number; height: number },
  rect2: { x: number; y: number; width: number; height: number }
): boolean => {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
};

export const checkPlatformCollision = (
  player: Player,
  platform: Platform
): 'top' | 'bottom' | 'left' | 'right' | null => {
  if (!checkCollision(player, platform)) return null;

  // Calculate overlap on each side
  const overlapLeft = player.x + player.width - platform.x;
  const overlapRight = platform.x + platform.width - player.x;
  const overlapTop = player.y + player.height - platform.y;
  const overlapBottom = platform.y + platform.height - player.y;

  // Find minimum overlap
  const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

  if (minOverlap === overlapTop && player.velocityY > 0) {
    return 'top';
  } else if (minOverlap === overlapBottom && player.velocityY < 0) {
    return 'bottom';
  } else if (minOverlap === overlapLeft) {
    return 'left';
  } else if (minOverlap === overlapRight) {
    return 'right';
  }

  return null;
};

export const checkCollectibleCollision = (
  player: Player,
  collectible: Collectible
): boolean => {
  if (collectible.collected) return false;
  
  const collectibleSize = 24;
  return checkCollision(
    player,
    {
      x: collectible.x - collectibleSize / 2,
      y: collectible.y - collectibleSize / 2,
      width: collectibleSize,
      height: collectibleSize,
    }
  );
};

export const checkObstacleCollision = (
  player: Player,
  obstacle: Obstacle
): boolean => {
  return checkCollision(player, obstacle);
};

export const checkGoalCollision = (
  player: Player,
  goal: { x: number; y: number }
): boolean => {
  const goalSize = 80;
  return checkCollision(
    player,
    {
      x: goal.x - goalSize / 2,
      y: goal.y - goalSize / 2,
      width: goalSize,
      height: goalSize,
    }
  );
};
