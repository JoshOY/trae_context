export class InputHandler {
    constructor() {
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 }; // Buffer to prevent 180 turns
        
        window.addEventListener('keydown', (e) => this.handleKey(e));
        
        // Touch support (simple swipe)
        this.touchStartX = 0;
        this.touchStartY = 0;
        window.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
            this.touchStartY = e.changedTouches[0].screenY;
        }, {passive: false});
        
        window.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const touchEndY = e.changedTouches[0].screenY;
            this.handleSwipe(touchEndX, touchEndY);
        }, {passive: false});
    }

    handleKey(e) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
            e.preventDefault();
        }
        switch(e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                if (this.direction.y === 0) this.nextDirection = { x: 0, y: -1 };
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                if (this.direction.y === 0) this.nextDirection = { x: 0, y: 1 };
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                if (this.direction.x === 0) this.nextDirection = { x: -1, y: 0 };
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                if (this.direction.x === 0) this.nextDirection = { x: 1, y: 0 };
                break;
        }
    }
    
    handleSwipe(endX, endY) {
        const dx = endX - this.touchStartX;
        const dy = endY - this.touchStartY;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            // Horizontal
            if (dx > 0 && this.direction.x === 0) this.nextDirection = { x: 1, y: 0 };
            else if (dx < 0 && this.direction.x === 0) this.nextDirection = { x: -1, y: 0 };
        } else {
            // Vertical
            if (dy > 0 && this.direction.y === 0) this.nextDirection = { x: 0, y: 1 };
            else if (dy < 0 && this.direction.y === 0) this.nextDirection = { x: 0, y: -1 };
        }
    }

    update() {
        this.direction = this.nextDirection;
        return this.direction;
    }
    
    reset() {
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
    }
}
