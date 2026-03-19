import React, { useState, useEffect, useCallback, useRef } from "react";
import { Trophy, Play, RotateCcw, Pause } from "lucide-react";

// --- Constants ---
const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 50;

type Point = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type GameStatus = "idle" | "playing" | "paused" | "gameover";

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = "UP";

// Helper to generate random food position not on the snake
const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  let isOccupied = true;
  while (isOccupied) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    isOccupied = snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y);
  }
  return newFood!;
};

export default function Home() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [status, setStatus] = useState<GameStatus>("idle");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("snakeHighScore");
    return saved ? parseInt(saved, 10) : 0;
  });

  // Use refs for mutable values needed inside the game loop to avoid stale closures
  // and unnecessary re-renders or effect re-triggers.
  const directionRef = useRef<Direction>(INITIAL_DIRECTION);
  const lastProcessedDirectionRef = useRef<Direction>(INITIAL_DIRECTION);

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys and space
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === " " || e.key === "Enter") {
        if (status === "idle" || status === "gameover") {
          startGame();
        } else if (status === "playing") {
          setStatus("paused");
        } else if (status === "paused") {
          setStatus("playing");
        }
        return;
      }

      // Only allow direction changes when playing or idle
      if (status !== "playing" && status !== "idle") return;

      const currentDir = lastProcessedDirectionRef.current;

      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          if (currentDir !== "DOWN") directionRef.current = "UP";
          break;
        case "ArrowDown":
        case "s":
        case "S":
          if (currentDir !== "UP") directionRef.current = "DOWN";
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          if (currentDir !== "RIGHT") directionRef.current = "LEFT";
          break;
        case "ArrowRight":
        case "d":
        case "D":
          if (currentDir !== "LEFT") directionRef.current = "RIGHT";
          break;
      }
      
      // Start game on first directional key press if idle
      if (status === "idle") {
        setStatus("playing");
      }
    },
    [status]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const gameOver = useCallback(() => {
    setStatus("gameover");
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("snakeHighScore", score.toString());
    }
  }, [score, highScore]);

  const moveSnake = useCallback(() => {
    if (status !== "playing") return;

    setSnake((prev) => {
      const head = prev[0];
      const currentDir = directionRef.current;
      lastProcessedDirectionRef.current = currentDir;
      setDirection(currentDir);

      const newHead = { ...head };

      switch (currentDir) {
        case "UP":
          newHead.y -= 1;
          break;
        case "DOWN":
          newHead.y += 1;
          break;
        case "LEFT":
          newHead.x -= 1;
          break;
        case "RIGHT":
          newHead.x += 1;
          break;
      }

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        gameOver();
        return prev;
      }

      // Check self collision
      if (prev.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        gameOver();
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop(); // remove tail
      }

      return newSnake;
    });
  }, [status, food, gameOver]);

  // Game Loop
  useEffect(() => {
    if (status === "playing") {
      const currentSpeed = Math.max(MIN_SPEED, INITIAL_SPEED - Math.floor(score / 50) * SPEED_INCREMENT);
      const interval = setInterval(moveSnake, currentSpeed);
      return () => clearInterval(interval);
    }
  }, [status, moveSnake, score]);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    directionRef.current = INITIAL_DIRECTION;
    lastProcessedDirectionRef.current = INITIAL_DIRECTION;
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setFood(generateFood(INITIAL_SNAKE));
    setStatus("playing");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center scanlines p-4">
      {/* Header */}
      <div className="mb-8 text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold tracking-widest neon-text-pink uppercase">
          CYBER SNAKE
        </h1>
        <div className="flex items-center justify-center gap-8 text-xl">
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-sm uppercase tracking-widest">Score</span>
            <span className="neon-text-blue text-3xl font-bold">{score}</span>
          </div>
          <div className="w-px h-10 bg-cyan-900/50"></div>
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-sm uppercase tracking-widest flex items-center gap-1">
              <Trophy className="w-4 h-4" /> Best
            </span>
            <span className="neon-text-green text-3xl font-bold">{highScore}</span>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div className="relative">
        <div 
          className="neon-border-blue bg-black/60 backdrop-blur-sm rounded-sm overflow-hidden"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: "min(90vw, 500px)",
            height: "min(90vw, 500px)",
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some((s) => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`
                  border border-cyan-900/20 
                  ${isHead ? "neon-box-green bg-white z-10" : ""}
                  ${isSnake && !isHead ? "neon-box-green opacity-80" : ""}
                  ${isFood ? "neon-box-pink animate-pulse" : ""}
                `}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {status !== "playing" && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center z-20 neon-border-blue">
            {status === "idle" && (
              <div className="text-center space-y-6 animate-pulse">
                <p className="neon-text-blue text-2xl mb-4">READY PLAYER ONE</p>
                <button 
                  onClick={startGame}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 font-bold tracking-widest"
                >
                  <Play className="w-5 h-5" /> START GAME
                </button>
                <p className="text-gray-400 text-sm mt-4">Press SPACE or Arrow Keys</p>
              </div>
            )}
            
            {status === "paused" && (
              <div className="text-center space-y-6">
                <p className="neon-text-blue text-3xl font-bold tracking-widest">PAUSED</p>
                <button 
                  onClick={() => setStatus("playing")}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 font-bold tracking-widest mx-auto"
                >
                  <Play className="w-5 h-5" /> RESUME
                </button>
              </div>
            )}

            {status === "gameover" && (
              <div className="text-center space-y-6">
                <p className="neon-text-pink text-5xl font-bold tracking-widest mb-2">GAME OVER</p>
                <p className="text-cyan-400 text-xl mb-6">FINAL SCORE: {score}</p>
                <button 
                  onClick={startGame}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-black transition-all duration-300 font-bold tracking-widest mx-auto"
                >
                  <RotateCcw className="w-5 h-5" /> RESTART SYSTEM
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Controls for Mobile / Help */}
      <div className="mt-8 flex gap-8 text-cyan-700 text-sm tracking-widest">
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 border border-cyan-900 rounded bg-black/50 text-cyan-400 font-sans">W</kbd>
          <kbd className="px-2 py-1 border border-cyan-900 rounded bg-black/50 text-cyan-400 font-sans">A</kbd>
          <kbd className="px-2 py-1 border border-cyan-900 rounded bg-black/50 text-cyan-400 font-sans">S</kbd>
          <kbd className="px-2 py-1 border border-cyan-900 rounded bg-black/50 text-cyan-400 font-sans">D</kbd>
          <span>to move</span>
        </div>
        <div className="flex items-center gap-2">
          <kbd className="px-4 py-1 border border-cyan-900 rounded bg-black/50 text-cyan-400 font-sans">SPACE</kbd>
          <span>to pause</span>
        </div>
      </div>
    </div>
  );
}
