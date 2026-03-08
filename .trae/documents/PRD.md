# Product Requirements Document (PRD)

## 1. Project Overview
**Product Name**: Neon Snake 2077
**Description**: A high-fidelity, retro-futuristic reimagining of the classic Snake game. It combines addictive arcade gameplay with a bold cyberpunk aesthetic, featuring neon visuals, CRT monitor effects, and glitch animations.
**Platform**: Web (Desktop & Mobile)

## 2. Target Audience
- Retro gaming enthusiasts.
- Fans of cyberpunk and synthwave aesthetics.
- Casual gamers looking for a quick, visually engaging experience.

## 3. Core Features
### 3.1 Gameplay Mechanics
- **Classic Snake**: Player controls a snake that moves continuously.
- **Eat & Grow**: Consuming "food" increases the snake's length and the player's score.
- **Collision Detection**: Game over if the snake hits the walls or its own body.
- **Speed Scaling**: The game speed increases slightly as the snake grows, increasing difficulty.
- **High Score**: Persists the highest score using `localStorage`.

### 3.2 Visual & Aesthetic Direction
- **Theme**: Cyberpunk / Synthwave. Dark background with vibrant neon colors (Cyan, Magenta, Lime Green).
- **CRT Effect**: A simulated CRT monitor overlay with scanlines, slight curvature, and chromatic aberration.
- **Neon Glow**: All game elements (snake, food, walls) should have a glowing effect.
- **Particle Effects**: Explosion of particles when food is eaten.
- **Glitch Effects**: Visual glitches on "Game Over" or high score milestones.

### 3.3 User Interface (UI)
- **Start Screen**: Animated title logo, blinking "PRESS START" or "INSERT COIN" text.
- **HUD (Heads-Up Display)**:
    - Current Score (Digital font).
    - High Score (Digital font).
- **Game Over Screen**:
    - "SYSTEM FAILURE" or "GAME OVER" message with glitch effect.
    - Final Score display.
    - "RETRY" button.

### 3.4 Audio (Optional but Recommended)
- Retro arcade sound effects for eating (blip) and crashing (noise).
- Background hum or low-fi synth drone.

## 4. Technical Constraints
- **Performance**: Must run at a stable 60 FPS on modern devices.
- **Responsiveness**: The game canvas must scale to fit different screen sizes while maintaining the grid aspect ratio.
- **Stack**: HTML5, CSS3, Vanilla JavaScript (ES6+). No heavy frameworks to ensure lightweight performance.
- **Input**: Support for Keyboard (Arrow keys, WASD) and Touch (Swipe gestures).

## 5. Success Metrics
- Smooth gameplay without lag.
- Visuals are distinct and match the "Neon Cyberpunk" aesthetic.
- Game state transitions (Start -> Play -> Over -> Restart) are bug-free.
