# Technical Architecture Document

## 1. Architecture Overview
The application will be built using **Vanilla JavaScript (ES6+)** with **HTML5 Canvas** for rendering. This approach ensures maximum performance and control over the visual effects (glow, particles) without the overhead of a framework like React or Vue.

## 2. Tech Stack
- **Language**: JavaScript (ES6+ Modules)
- **Rendering**: HTML5 Canvas API (2D Context)
- **Styling**: CSS3 (for CRT overlays, layout, and UI animations)
- **Build Tool**: Vite (recommended for fast dev server and bundling, though simple HTML/JS works too. We will stick to simple modules for now).

## 3. System Components

### 3.1 `Game` (Main Controller)
- **Responsibility**: Manages the game loop, initializes other components, and handles state transitions.
- **Properties**:
    - `canvas`: Reference to the HTML canvas element.
    - `ctx`: The 2D rendering context.
    - `state`: Current game state (MENU, PLAYING, GAME_OVER).
    - `lastTime`: Timestamp for calculating delta time.
- **Methods**:
    - `init()`: Setup event listeners and reset game.
    - `loop(timestamp)`: Main game loop (update + draw).
    - `update(dt)`: Update game logic.
    - `draw()`: Render the game.

### 3.2 `Snake`
- **Responsibility**: Manages the snake's position, movement, and growth.
- **Properties**:
    - `body`: Array of `{x, y}` coordinates. `body[0]` is the head.
    - `direction`: Current movement vector `{x, y}`.
    - `nextDirection`: Buffer for the next input (to prevent 180-degree turns in one frame).
    - `growPending`: Integer indicating how many segments to add.
- **Methods**:
    - `update()`: Move the snake based on direction.
    - `grow()`: Increase length.
    - `checkCollision(gridWidth, gridHeight)`: Return true if collided with wall or self.
    - `draw(ctx)`: Render the snake with neon glow.

### 3.3 `Food`
- **Responsibility**: Manages food spawning and rendering.
- **Properties**:
    - `position`: `{x, y}` coordinate.
    - `type`: Optional (e.g., different colors for bonus points).
- **Methods**:
    - `spawn(snakeBody, gridWidth, gridHeight)`: Randomly place food ensuring it doesn't overlap the snake.
    - `draw(ctx)`: Render the food with a pulsing effect.

### 3.4 `ParticleSystem`
- **Responsibility**: visual feedback for actions.
- **Properties**:
    - `particles`: Array of particle objects `{x, y, vx, vy, life, color}`.
- **Methods**:
    - `emit(x, y, color, count)`: Create new particles.
    - `update()`: Update physics and remove dead particles.
    - `draw(ctx)`: Render particles.

### 3.5 `InputHandler`
- **Responsibility**: Capture user input and map to game actions.
- **Methods**:
    - `listen()`: Attach keydown and touchstart/move/end listeners.
    - `getDirection()`: Return the latest requested direction.

## 4. Data Structures & Constants
- **Grid**: The game world is divided into a grid (e.g., 20x20 or dynamic based on screen).
- **Cell Size**: Calculated dynamically based on canvas size to ensure responsiveness.
- **Colors**:
    - Primary: `#0ff` (Cyan) - Snake
    - Secondary: `#f0f` (Magenta) - Food
    - Danger: `#f00` (Red) - Collision/Game Over
    - Background: `#050505` (Near Black)

## 5. File Structure
```
/workspace
  /index.html        # Main entry point, canvas container
  /style.css         # CSS for layout, CRT effects, UI overlay
  /src
    /main.js         # Entry point, initializes Game
    /Game.js         # Main game loop and state management
    /Snake.js        # Snake logic
    /Food.js         # Food logic
    /Particle.js     # Particle system
    /Input.js        # Input handling
    /Utils.js        # Helper functions (random, collision check)
```

## 6. Implementation Steps
1.  **Setup**: Create HTML structure and CSS for the "CRT monitor" look.
2.  **Core Loop**: Implement `requestAnimationFrame` loop in `Game.js`.
3.  **Snake Logic**: Implement movement and drawing.
4.  **Input**: Connect keyboard arrow keys to snake direction.
5.  **Food & Growth**: Add food spawning and collision logic.
6.  **Visual Polish**: Add glow effects, particles, and screen shake.
7.  **UI Integration**: Add Start/Game Over screens overlaying the canvas.
