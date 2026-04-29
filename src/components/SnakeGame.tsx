import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const BASE_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const directionRef = useRef<Point>(INITIAL_DIRECTION);
  const lastUpdateTimeRef = useRef<number>(0);
  const moveQueueRef = useRef<Point[]>([]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    moveQueueRef.current = [];
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    const nextDir = moveQueueRef.current[moveQueueRef.current.length - 1] || directionRef.current;
    
    switch (e.key) {
      case 'ArrowUp':
        if (nextDir.y !== 1) moveQueueRef.current.push({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (nextDir.y !== -1) moveQueueRef.current.push({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (nextDir.x !== 1) moveQueueRef.current.push({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (nextDir.x !== -1) moveQueueRef.current.push({ x: 1, y: 0 });
        break;
      case ' ':
        setIsPaused(prev => !prev);
        break;
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const update = useCallback((time: number) => {
    if (gameOver || isPaused) return;

    if (time - lastUpdateTimeRef.current < BASE_SPEED) {
      requestAnimationFrame(update);
      return;
    }
    lastUpdateTimeRef.current = time;

    setSnake(prevSnake => {
      if (moveQueueRef.current.length > 0) {
        directionRef.current = moveQueueRef.current.shift()!;
      }
      
      const head = prevSnake[0];
      const newHead = {
        x: head.x + directionRef.current.x,
        y: head.y + directionRef.current.y,
      };

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        setIsPaused(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });

    requestAnimationFrame(update);
  }, [gameOver, isPaused, food, generateFood, score, highScore]);

  useEffect(() => {
    const animationId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationId);
  }, [update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (subtle)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#008888';
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ffff';
      }
      
      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
      ctx.shadowBlur = 0;
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl rounded-3xl border border-cyan-500/30 shadow-[0_0_50px_rgba(0,255,255,0.1)]">
      <div className="flex justify-between w-full max-w-[400px] items-center mb-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-500 font-mono">Score</span>
          <span className="text-3xl font-mono text-white leading-none">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-[0.2em] text-pink-500 font-mono">High Score</span>
          <span className="text-3xl font-mono text-white leading-none">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-lg border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(0,255,255,0.2)] bg-black"
        />
        
        <AnimatePresence>
          {isPaused && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg cursor-pointer"
              onClick={() => setIsPaused(false)}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full border-2 border-cyan-500 flex items-center justify-center text-cyan-500 hover:bg-cyan-500 hover:text-black transition-colors">
                  <Play size={32} fill="currentColor" />
                </div>
                <span className="text-sm font-mono uppercase tracking-widest text-cyan-500">Resume Game</span>
              </div>
            </motion.div>
          )}

          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg p-8 text-center"
            >
              <div className="flex flex-col items-center gap-6">
                <Trophy size={64} className="text-yellow-500 animate-bounce" />
                <div>
                  <h2 className="text-4xl font-display font-bold text-white mb-2 tracking-tighter uppercase">Game Over</h2>
                  <p className="text-cyan-500 font-mono">Final Score: {score}</p>
                </div>
                <button
                  onClick={resetGame}
                  className="px-8 py-3 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(0,255,255,0.5)] flex items-center gap-2 uppercase tracking-tighter"
                >
                  <RotateCcw size={20} />
                  Try Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-[400px]">
        <div className="p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm">
          <span className="text-[10px] uppercase font-mono text-white/40 block mb-1">Controls</span>
          <p className="text-xs text-white/70 leading-relaxed font-mono">
            ARROWS to move<br/>
            SPACE to pause
          </p>
        </div>
        <button
          onClick={() => setIsPaused(p => !p)}
          className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors flex items-center justify-center gap-3"
        >
          {isPaused ? <Play size={20} className="text-cyan-500" /> : <Pause size={20} className="text-cyan-500" />}
          <span className="text-xs uppercase font-mono font-bold text-cyan-500 tracking-widest">
            {isPaused ? 'Start' : 'Pause'}
          </span>
        </button>
      </div>
    </div>
  );
};
