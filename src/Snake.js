export class Snake {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.body = [
            { x: 5, y: 5 },
            { x: 4, y: 5 },
            { x: 3, y: 5 }
        ];
        this.direction = { x: 1, y: 0 };
        this.color = '#0ff'; // Cyan
        this.growPending = 0;
    }

    setDirection(dir) {
        // Prevent 180 degree turns
        if (dir.x !== 0 && this.direction.x !== 0) return;
        if (dir.y !== 0 && this.direction.y !== 0) return;
        this.direction = dir;
    }

    update(inputDirection) {
        // Update direction from input if provided
        if (inputDirection) {
            this.direction = inputDirection;
        }

        const head = { ...this.body[0] };
        head.x += this.direction.x;
        head.y += this.direction.y;

        this.body.unshift(head);

        if (this.growPending > 0) {
            this.growPending--;
        } else {
            this.body.pop();
        }
    }

    grow() {
        this.growPending++;
    }

    checkCollision(cols, rows) {
        const head = this.body[0];

        // Wall Collision
        if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows) {
            return true;
        }

        // Self Collision
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) {
                return true;
            }
        }

        return false;
    }

    checkFoodCollision(foodPosition) {
        const head = this.body[0];
        return head.x === foodPosition.x && head.y === foodPosition.y;
    }

    draw(ctx) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;

        this.body.forEach((segment, index) => {
            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            
            // Head is slightly different
            if (index === 0) {
                ctx.fillStyle = '#fff'; // White head center
                ctx.fillRect(x, y, this.gridSize, this.gridSize);
                ctx.fillStyle = this.color;
            } else {
                // Body segments slightly smaller
                ctx.fillRect(x + 1, y + 1, this.gridSize - 2, this.gridSize - 2);
            }
        });

        ctx.shadowBlur = 0;
    }
    
    reset() {
        this.body = [
            { x: 5, y: 5 },
            { x: 4, y: 5 },
            { x: 3, y: 5 }
        ];
        this.direction = { x: 1, y: 0 };
        this.growPending = 0;
    }
}
