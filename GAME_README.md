# 💕 Love Adventure - A Mario-Style Platformer Game

A charming 2D platformer game built with React, TypeScript, and Framer Motion, designed as a personalized gift experience with sweet surprises at every level.

## 🎮 Features

### Game Mechanics
- **Smooth platforming physics** with gravity, jumping, and collision detection
- **Multiple platform types:**
  - Static platforms
  - Moving platforms (horizontal motion)
  - Crumbling platforms (fall after standing on them)
  - Bouncy platforms (launch player higher)
- **Collectibles:** Hearts, stars, and gift boxes with particle effects
- **Obstacles:** "NOPE" blocks, "NO" buttons, and emoji monsters with funny messages
- **Lives system** with respawning at level start
- **Progress saving** using localStorage

### Visual Design (Neo-Kawaii Chaos)
- **Color palette:** Peachy-pink to lavender gradients with neon accents
- **Typography:** 
  - Fredoka One / Baloo 2 for headings (ultra bold, bubbly)
  - DM Sans for UI text (clean, legible)
  - Caveat for personal messages (handwritten feel)
- **Animations:**
  - Floating background elements (hearts, stars)
  - Particle effects on collectibles
  - Smooth character movement with squash-and-stretch
  - Confetti celebration on level completion

### Game Screens
1. **Title Screen** - Animated welcome with floating hearts
2. **Welcome Animation** - First-time player onboarding (only shown once)
3. **Level Select Hub** - Visual level grid with lock/unlock states and star ratings
4. **Game Canvas** - Full platforming gameplay with HUD
5. **Surprise Modal** - Level completion rewards (messages, memes, animations)

### Controls
- **Arrow Keys** or **WASD** - Move left/right
- **Spacebar** or **Up Arrow** - Jump
- **ESC** or **P** - Pause game

## 📁 Project Structure

```
src/
├── components/
│   └── game/
│       ├── Game.tsx              # Main game manager
│       ├── TitleScreen.tsx       # Opening screen
│       ├── WelcomeAnimation.tsx  # First-time welcome
│       ├── LevelSelect.tsx       # Level hub
│       ├── GameCanvas.tsx        # Main gameplay
│       ├── Player.tsx            # Player character
│       ├── Platform.tsx          # Platform rendering
│       ├── Collectible.tsx       # Collectible items
│       ├── Obstacle.tsx          # Obstacles
│       ├── HUD.tsx               # Heads-up display
│       ├── SurpriseModal.tsx     # Level completion modal
│       └── ParticleEffect.tsx    # Particle system
├── hooks/
│   ├── useKeyboard.ts            # Keyboard input handling
│   └── useGameLoop.ts            # Game loop with RAF
├── utils/
│   └── collision.ts              # Collision detection
├── constants/
│   └── game.ts                   # Game constants
├── types/
│   └── game.ts                   # TypeScript types
└── data/
    └── levels.ts                 # Level definitions
```

## 🎯 Levels

### Level 1: First Steps Together
Introduction level with simple platforms and basic collectibles.

### Level 2: Jumping to Conclusions
Introduces moving platforms and bouncy surfaces.

### Level 3: The Crumbling Path
Features crumbling platforms that fall after standing on them.

### Level 4: Heart Chase
Combines multiple platform types with increased difficulty.

### Level 5: The Final Leap
Most challenging level with all mechanics and obstacles.

## 🎨 Customization

### Adding New Levels
Edit `src/data/levels.ts` and add a new level object:

```typescript
{
  id: 'level-x',
  name: 'Your Level Name',
  backgroundColor: 'linear-gradient(135deg, #color1 0%, #color2 100%)',
  unlocked: false,
  completed: false,
  stars: 0,
  startPosition: { x: 50, y: 450 },
  goalPosition: { x: 1100, y: 450 },
  platforms: [
    { id: 'p1', x: 0, y: 500, width: 300, height: 20, type: 'static' },
    // Add more platforms...
  ],
  collectibles: [
    { id: 'c1', x: 400, y: 400, type: 'heart', collected: false },
    // Add more collectibles...
  ],
  obstacles: [],
  surprise: {
    type: 'message', // or 'meme' or 'animation'
    title: 'Your Title',
    content: 'Your message or image URL',
  },
}
```

### Modifying Game Physics
Edit `src/constants/game.ts`:

```typescript
export const GRAVITY = 0.6;         // Gravity strength
export const JUMP_FORCE = -12;      // Jump velocity
export const MOVE_SPEED = 5;        // Horizontal speed
export const MAX_FALL_SPEED = 15;   // Terminal velocity
```

### Changing Colors
Update `src/constants/game.ts` COLORS object or modify the Tailwind classes in components.

## 🚀 Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🎁 Personalization Ideas

1. **Replace surprise messages** with your own personal notes
2. **Add custom meme images** using Unsplash or your own photos
3. **Adjust difficulty** by modifying platform positions and obstacle placement
4. **Change the player character** by updating the Player.tsx component
5. **Add sound effects** using the Web Audio API or Howler.js

## 📝 Technical Details

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Animation:** Framer Motion
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Physics:** Custom collision detection and game loop
- **State Management:** React hooks + localStorage for persistence

## 💡 Tips

- The game saves progress automatically in localStorage
- First-time players see a welcome animation
- Level progress persists between sessions
- Clear localStorage to reset progress: `localStorage.clear()`

---

Made with 💖 and JavaScript
