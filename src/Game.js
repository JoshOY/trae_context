import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { InputHandler } from './Input.js';
import { ParticleSystem } from './Particle.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.gridSize = 20; // Size of each grid cell in pixels
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.snake = new Snake(this.gridSize);
        this.food = new Food(this.gridSize);
        this.input = new InputHandler();
        this.particles = new ParticleSystem();
        
        this.score = 0;
        this.highScore = localStorage.getItem('neonSnakeHighScore') || 0;
        this.updateScoreDisplay();
        
        this.state = 'MENU'; // MENU, PLAYING, GAMEOVER
        this.lastTime = 0;
        this.accumulatedTime = 0;
        this.tickRate = 100; // 100ms per frame (10 FPS)
        
        this.setupUI();
        
        // Initial draw
        this.draw();
        
        requestAnimationFrame((t) => this.loop(t));
    }
    
    setupUI() {
        const startHandler = (e) => {
            if (this.state === 'MENU') {
                this.startGame();
            } else if (this.state === 'GAMEOVER' && (e.key === 'Enter' || e.type === 'click' || e.type === 'touchstart')) {
                this.startGame();
            }
        };

        window.addEventListener('keydown', startHandler);
        
        const retryBtn = document.getElementById('retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent bubbling if needed
                this.startGame();
            });
            retryBtn.addEventListener('touchstart', (e) => {
                e.stopPropagation();
                this.startGame();
            });
        }
        
        // Touch to start on screen
        document.getElementById('start-screen').addEventListener('touchstart', startHandler);
    }
    
    resize() {
        const container = document.getElementById('game-container');
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
        
        // Recalculate cols/rows
        this.cols = Math.floor(this.canvas.width / this.gridSize);
        this.rows = Math.floor(this.canvas.height / this.gridSize);
        
        // If playing, might need to ensure snake/food are within bounds?
        // For now, let's assume resize resets game or just keep going (might clip).
    }
    
    startGame() {
        this.state = 'PLAYING';
        this.score = 0;
        this.tickRate = 100;
        this.updateScoreDisplay();
        
        this.snake.reset();
        this.input.reset();
        this.particles.reset();
        this.food.spawn(this.snake.body, this.cols, this.rows);
        
        document.getElementById('start-screen').classList.remove('active');
        document.getElementById('game-over-screen').classList.remove('active');
    }
    
    gameOver() {
        this.state = 'GAMEOVER';
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('neonSnakeHighScore', this.highScore);
        }
        this.updateScoreDisplay();
        document.getElementById('final-score').innerText = this.score;
        document.getElementById('game-over-screen').classList.add('active');
        
        // Shake effect
        this.shakeScreen();
    }
    
    shakeScreen() {
        const container = document.getElementById('game-container');
        container.style.transform = 'translate(5px, 5px)';
        setTimeout(() => container.style.transform = 'translate(-5px, -5px)', 50);
        setTimeout(() => container.style.transform = 'translate(5px, -5px)', 100);
        setTimeout(() => container.style.transform = 'translate(0, 0)', 150);
    }
    
    updateScoreDisplay() {
        document.getElementById('score').innerText = this.score;
        document.getElementById('high-score').innerText = this.highScore;
    }
    
    loop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;
        
        if (this.state === 'PLAYING') {
            this.accumulatedTime += deltaTime;
            
            // Update logic at fixed time step
            if (this.accumulatedTime > this.tickRate) {
                this.update();
                this.accumulatedTime -= this.tickRate;
            }
            
            // Particles update every frame
            this.particles.update();
        }
        
        this.draw();
        requestAnimationFrame((t) => this.loop(t));
    }
    
    update() {
        const dir = this.input.update();
        
        // 1. Predict collision with walls before moving
        const head = this.snake.body[0];
        const nextX = head.x + dir.x;
        const nextY = head.y + dir.y;
        
        // Wall Collision
        if (nextX < 0 || nextX >= this.cols || nextY < 0 || nextY >= this.rows) {
            this.gameOver();
            return;
        }
        
        // 2. Move Snake
        this.snake.update(dir);
        
        // 3. Check Self Collision (after move, as head has moved into body)
        // Actually, checkCollision in Snake checks if head overlaps body.
        // If head moved into body position, it's a hit.
        // Note: Tail moved away, so checkCollision should handle that (Snake.js logic handles pop after unshift)
        if (this.snake.checkCollision(this.cols, this.rows)) {
            this.gameOver();
            return;
        }
        
        // 4. Check Food
        if (this.snake.checkFoodCollision(this.food.position)) {
            this.score += 10;
            this.updateScoreDisplay();
            this.snake.grow();
            
            // Emit particles at eaten food position
            this.particles.emit(
                (this.food.position.x * this.gridSize) + (this.gridSize / 2), 
                (this.food.position.y * this.gridSize) + (this.gridSize / 2), 
                '#f0f', 
                20
            );
            
            this.food.spawn(this.snake.body, this.cols, this.rows);
            
            // Increase speed
            if (this.tickRate > 50) {
                this.tickRate -= 2; 
            }
        }
    }
    
    draw() {
        // Clear with slight trail effect? No, clean clear for crisp retro look.
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background again to ensure opacity if we used trails
        // But since we use clearRect, we rely on CSS background.
        // Wait, canvas is transparent by default? No, we need to fill if we want to hide previous frames.
        // Actually clearRect clears to transparent. CSS background shows through.
        // That's fine.
        
        this.food.draw(this.ctx);
        this.snake.draw(this.ctx);
        this.particles.draw(this.ctx);
    }
}
