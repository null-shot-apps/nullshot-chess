'use client';

import { useState } from 'react';
import ChessBoard from '@/components/ChessBoard';
import SocialShare from '@/components/SocialShare';

export default function Arena() {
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
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">♟️ Chess Arena</h1>
            <div className="bg-green-600/20 border border-green-600/30 rounded-full px-3 py-1 text-sm">
              🔴 LIVE
            </div>
          </div>
          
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
            Share Game
          </button>
        </div>
      </header>

      {/* Arena Stats */}
      <div className="p-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-400">1,247</div>
              <div className="text-sm text-white/70">Games Today</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">89</div>
              <div className="text-sm text-white/70">Players Online</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">456</div>
              <div className="text-sm text-white/70">AI Matches</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">⭐ 4.9</div>
              <div className="text-sm text-white/70">Player Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          <ChessBoard 
            gameMode={gameMode} 
            onGameEnd={handleGameEnd}
          />
          
          {gameResult && (
            <div className="mt-6 text-center">
              <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-600/30 rounded-lg p-6 inline-block">
                <h2 className="text-2xl font-bold mb-2">🎉 Game Over!</h2>
                <p className="text-lg mb-4">{gameResult}</p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setShowShare(true)}
                    className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                  >
                    🏆 Share Victory!
                  </button>
                  <button
                    onClick={() => {
                      setGameResult(null);
                      window.location.reload();
                    }}
                    className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition-colors"
                  >
                    🔄 Play Again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer with Social Links */}
      <footer className="mt-12 border-t border-white/10 p-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-4">
            <h3 className="text-lg font-bold mb-2">🌍 Share Chess Arena with the World!</h3>
            <p className="text-white/70 mb-4">
              Help us grow the chess community by sharing this game with your friends!
            </p>
            <button
              onClick={() => setShowShare(true)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-3 rounded-lg transition-all transform hover:scale-105 font-medium"
            >
              🚀 Share Now & Invite Friends!
            </button>
          </div>
          
          <div className="text-sm text-white/50">
            <p>Built with ♟️ for chess lovers worldwide</p>
            <p className="mt-1">Play • Share • Compete • Enjoy</p>
          </div>
        </div>
      </footer>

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
