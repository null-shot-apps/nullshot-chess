'use client';

import { useState, useEffect } from 'react';
import ChessBoard from '../../components/ChessBoard';
import SocialShare from '../../components/SocialShare';

export default function Arena() {
  const [gameState, setGameState] = useState({
    winner: null,
    moves: 0,
    gameTime: 0,
    mode: 'player' // 'player' or 'agent'
  });
  const [gameResult, setGameResult] = useState(null);

  useEffect(() => {
    // Timer for game duration
    const timer = setInterval(() => {
      setGameState(prev => ({ ...prev, gameTime: prev.gameTime + 1 }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleGameEnd = (winner, totalMoves) => {
    setGameResult({
      winner,
      moves: totalMoves,
      duration: gameState.gameTime,
      mode: gameState.mode
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Chess Arena</h1>
          <div className="flex justify-center gap-8 text-lg">
            <div>Mode: <span className="text-purple-400">{gameState.mode === 'player' ? 'Player vs Player' : 'Player vs AI'}</span></div>
            <div>Time: <span className="text-green-400">{formatTime(gameState.gameTime)}</span></div>
            <div>Moves: <span className="text-blue-400">{gameState.moves}</span></div>
          </div>
        </div>

        {/* Game Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-slate-800 rounded-lg p-1 flex">
            <button
              onClick={() => setGameState(prev => ({ ...prev, mode: 'player' }))}
              className={`px-6 py-2 rounded-md transition-all ${
                gameState.mode === 'player' 
                  ? 'bg-purple-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Player Mode
            </button>
            <button
              onClick={() => setGameState(prev => ({ ...prev, mode: 'agent' }))}
              className={`px-6 py-2 rounded-md transition-all ${
                gameState.mode === 'agent' 
                  ? 'bg-purple-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              AI Mode
            </button>
          </div>
        </div>

        {/* Chess Board */}
        <div className="flex justify-center mb-8">
          <ChessBoard 
            mode={gameState.mode}
            onGameEnd={handleGameEnd}
            onMoveCount={(moves) => setGameState(prev => ({ ...prev, moves }))}
          />
        </div>

        {/* Game Result & Social Sharing */}
        {gameResult && (
          <div className="max-w-md mx-auto bg-slate-800 rounded-lg p-6 text-center">
            <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
            <div className="space-y-2 mb-6">
              <p className="text-xl">Winner: <span className="text-yellow-400">{gameResult.winner}</span></p>
              <p>Total Moves: <span className="text-blue-400">{gameResult.moves}</span></p>
              <p>Duration: <span className="text-green-400">{formatTime(gameResult.duration)}</span></p>
              <p>Mode: <span className="text-purple-400">{gameResult.mode === 'player' ? 'Player vs Player' : 'Player vs AI'}</span></p>
            </div>
            
            <SocialShare gameResult={gameResult} />
            
            <button
              onClick={() => {
                setGameResult(null);
                setGameState({ winner: null, moves: 0, gameTime: 0, mode: gameState.mode });
              }}
              className="mt-4 bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg transition-colors"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
