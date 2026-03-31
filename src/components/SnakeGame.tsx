import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 120;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    generateFood();
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-black jarring-border relative">
      <div className="flex justify-between w-full px-2 mb-2 border-b-4 border-[#FF00FF] pb-2">
        <div className="text-[#00FFFF] font-digital text-5xl tracking-widest glitch-intense" data-text={`DATA: ${score}`}>DATA: {score}</div>
        <div className="text-[#FF00FF] font-digital text-5xl tracking-widest glitch-intense" data-text={gameOver ? 'SYS_FAIL' : isPaused ? 'HALTED' : 'ACTIVE'}>{gameOver ? 'SYS_FAIL' : isPaused ? 'HALTED' : 'ACTIVE'}</div>
      </div>

      <div 
        className="relative bg-[#000] border-4 border-[#00FFFF] overflow-hidden"
        style={{ width: GRID_SIZE * 20, height: GRID_SIZE * 20 }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className="absolute bg-[#00FFFF]"
            style={{
              width: 20,
              height: 20,
              left: segment.x * 20,
              top: segment.y * 20,
              zIndex: 10,
              border: '1px solid #000',
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute bg-[#FF00FF] animate-pulse"
          style={{
            width: 20,
            height: 20,
            left: food.x * 20,
            top: food.y * 20,
            zIndex: 5,
            border: '1px solid #000',
          }}
        />

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
            <h2 className="text-[#FF00FF] text-6xl font-bold mb-6 glitch-intense" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
            <button
              onClick={resetGame}
              className="px-6 py-2 text-3xl font-digital uppercase jarring-border jarring-bg"
            >
              {">"} REBOOT_SEQUENCE
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <button
              onClick={() => setIsPaused(false)}
              className="px-8 py-3 text-4xl font-digital uppercase jarring-border jarring-bg"
            >
              {">"} INITIATE_SEQUENCE
            </button>
          </div>
        )}
      </div>

      <div className="text-[#FF00FF] text-xl font-mono uppercase tracking-widest mt-2">
        [ STATUS: {gameOver ? 'CORRUPTED' : isPaused ? 'STANDBY' : 'EXECUTING'} ]
      </div>
    </div>
  );
};
