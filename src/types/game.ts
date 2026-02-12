export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Velocity {
  x: number;
  y: number;
}

export interface Platform {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'static' | 'moving' | 'crumbling' | 'bouncy';
  moveSpeed?: number;
  moveRange?: number;
  startX?: number;
  crumbled?: boolean;
}

export interface Collectible {
  id: string;
  x: number;
  y: number;
  type: 'heart' | 'star' | 'gift';
  collected: boolean;
}

export interface Obstacle {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'nope' | 'no' | 'emoji';
  message?: string;
}

export interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  velocityX: number;
  velocityY: number;
  isJumping: boolean;
  facingRight: boolean;
  lives: number;
  character?: 'cat' | 'dog';
}

export interface Level {
  id: string;
  name: string;
  platforms: Platform[];
  collectibles: Collectible[];
  obstacles: Obstacle[];
  startPosition: Position;
  goalPosition: Position;
  surprise: Surprise;
  backgroundColor: string;
  unlocked: boolean;
  completed: boolean;
  stars: number;
}

export interface Surprise {
  type: 'message' | 'meme' | 'animation';
  content: string;
  title: string;
}

export interface GameState {
  currentLevel: number;
  lives: number;
  score: number;
  hearts: number;
  stars: number;
  gifts: number;
  isPaused: boolean;
  showSurprise: boolean;
  showLevelComplete: boolean;
}
