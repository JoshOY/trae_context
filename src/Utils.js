export function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

export function rectIntersect(r1, r2) {
    return !(r2.left > r1.right || 
             r2.right < r1.left || 
             r2.top > r1.bottom || 
             r2.bottom < r1.top);
}
