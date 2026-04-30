import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC<{ onScoreUpdate: (score: number) => void }> = ({ onScoreUpdate }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const speedRef = useRef<number>(150);

  const generateFood = useCallback((currentSnake: { x: number, y: number }[]) => {
    let newFood;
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
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    speedRef.current = 150;
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const nextScore = s + 10;
          onScoreUpdate(nextScore);
          return nextScore;
        });
        setFood(generateFood(newSnake));
        speedRef.current = Math.max(70, speedRef.current - 3);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, generateFood, isPaused, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      switch (key) {
        case 'w':
        case 'arrowup':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 's':
        case 'arrowdown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'a':
        case 'arrowleft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'd':
        case 'arrowright':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const tick = (timestamp: number) => {
    if (!lastUpdateRef.current) lastUpdateRef.current = timestamp;
    const elapsed = timestamp - lastUpdateRef.current;

    if (elapsed > speedRef.current) {
      moveSnake();
      lastUpdateRef.current = timestamp;
    }

    gameLoopRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(tick);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="relative">
      <div 
        className="relative bg-[#0d0d0d] border-4 border-slate-800 rounded-sm shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden"
        style={{ width: 440, height: 440 }}
      >
        {/* Visual Texture Grid */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }} 
        />

        <div className="relative w-full h-full p-[20px]">
          <div className="relative w-[400px] h-[400px]">
            {/* Snake */}
            {snake.map((segment, i) => (
              <motion.div
                key={`${segment.x}-${segment.y}-${i}`}
                className="absolute rounded-sm"
                initial={false}
                animate={{
                  left: segment.x * 20,
                  top: segment.y * 20,
                }}
                style={{
                  width: 18,
                  height: 18,
                  backgroundColor: i === 0 ? '#22d3ee' : `rgba(34, 211, 238, ${Math.max(0.2, 1 - i * 0.1)})`,
                  boxShadow: i === 0 ? '0 0 15px #22d3ee' : 'none',
                  zIndex: 20 - i
                }}
              />
            ))}

            {/* Food */}
            <motion.div
              className="absolute bg-[#d946ef] rounded-full"
              animate={{
                left: food.x * 20,
                top: food.y * 20,
                scale: [1, 1.2, 1],
              }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              style={{
                width: 18,
                height: 18,
                boxShadow: '0 0 20px #d946ef',
                zIndex: 10
              }}
            />
          </div>
        </div>

        {/* Overlay Modals */}
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-[2px]"
            >
              <div className="text-center">
                <motion.h2 
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  className={`text-5xl font-black mb-8 tracking-[0.2em] ${gameOver ? 'text-[#d946ef] drop-shadow-[0_0_10px_#d946ef]' : 'text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]'}`}
                >
                  {gameOver ? 'SYSTEM FAIL' : 'HALTED'}
                </motion.h2>
                <button
                  onClick={gameOver ? resetGame : () => setIsPaused(false)}
                  className="px-10 py-3 bg-white/5 hover:bg-white/10 border border-white/20 rounded-sm text-xs font-black tracking-[0.5em] transition-all hover:scale-105 active:scale-95"
                >
                  {gameOver ? 'REBOOT' : 'RESUME'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
