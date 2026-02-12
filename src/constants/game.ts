// Game physics constants
export const GRAVITY = 0.6;
export const JUMP_FORCE = -12;
export const MOVE_SPEED = 5;
export const MAX_FALL_SPEED = 15;
export const FRICTION = 0.8;
export const COYOTE_TIME = 100; // ms

// Canvas dimensions
export const CANVAS_WIDTH = 1200;
export const CANVAS_HEIGHT = 600;

// Player dimensions
export const PLAYER_WIDTH = 40;
export const PLAYER_HEIGHT = 40;

// Platform dimensions
export const PLATFORM_HEIGHT = 20;

// Collectible dimensions
export const COLLECTIBLE_SIZE = 24;

// Game colors matching the Neo-Kawaii Chaos design
export const COLORS = {
  background: {
    start: '#FFE5EC',
    end: '#E0BBE4',
  },
  platform: {
    fill: '#FFF5E1',
    border: '#6B4C6F',
  },
  accent: {
    cyan: '#00F5FF',
    magenta: '#FF006E',
    yellow: '#FFD60A',
  },
  text: '#2D2D34',
};
