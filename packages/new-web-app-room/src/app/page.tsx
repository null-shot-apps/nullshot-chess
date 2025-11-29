'use client';

import { useState } from 'react';
import ChessBoard from '@/components/ChessBoard';
import SocialShare from '@/components/SocialShare';

export default function ChessGame() {
  const [gameResult, setGameResult] = useState<string | null>(null);
  const [gameMode, setGameMode] = useState<'player' | 'agent'>('player');
  const [showShare, setShowShare] = useState(false);

  const handleGameEnd = (result: string) => {
    setGameResult(result);
    setShowShare(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="p-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">♟️ Chess Arena</h1>
          
          {/* Game Mode Toggle */}
          <div className="flex gap-2 bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setGameMode('player')}
              className={`px-4 py-2 rounded-md transition-all ${
                gameMode === 'player' 
                  ? 'bg-white text-black' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Player vs Player
            </button>
            <button
              onClick={() => setGameMode('agent')}
              className={`px-4 py-2 rounded-md transition-all ${
                gameMode === 'agent' 
                  ? 'bg-white text-black' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              vs AI Agent
            </button>
          </div>

          {/* Social Share Button */}
          <button
            onClick={() => setShowShare(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"/>
            </svg>
            Share
          </button>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          <ChessBoard 
            gameMode={gameMode} 
            onGameEnd={handleGameEnd}
          />
          
          {gameResult && (
            <div className="mt-6 text-center">
              <div className="bg-white/10 rounded-lg p-6 inline-block">
                <h2 className="text-2xl font-bold mb-2">Game Over!</h2>
                <p className="text-lg">{gameResult}</p>
                <button
                  onClick={() => setShowShare(true)}
                  className="mt-4 bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg transition-colors"
                >
                  Share Your Victory! 🏆
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Social Share Modal */}
      {showShare && (
        <SocialShare
          gameResult={gameResult}
          gameMode={gameMode}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}

