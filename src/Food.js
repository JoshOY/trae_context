import { getRandomInt } from './Utils.js';

export class Food {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.position = { x: 0, y: 0 };
        this.color = '#f0f'; // Magenta
    }

    spawn(snakeBody, cols, rows) {
        let valid = false;
        while (!valid) {
            this.position.x = getRandomInt(0, cols);
            this.position.y = getRandomInt(0, rows);
            
            // Check if food spawns on snake
            valid = !snakeBody.some(segment => segment.x === this.position.x && segment.y === this.position.y);
        }
    }

    draw(ctx) {
        const x = this.position.x * this.gridSize;
        const y = this.position.y * this.gridSize;
        
        // Neon Glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        
        // Draw slightly smaller than grid for style
        ctx.fillRect(x + 2, y + 2, this.gridSize - 4, this.gridSize - 4);
        
        ctx.shadowBlur = 0;
    }
}
