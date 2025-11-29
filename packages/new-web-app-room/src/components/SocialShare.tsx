'use client';

import { useState } from 'react';

interface SocialShareProps {
  gameResult: string | null;
  gameMode: 'player' | 'agent';
  onClose: () => void;
}

export default function SocialShare({ gameResult, gameMode, onClose }: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const gameUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = gameResult 
    ? `🏆 Just finished an epic chess game! ${gameResult} ${gameMode === 'agent' ? 'vs AI' : 'vs human'} 🎯`
    : `♟️ Playing chess online! Join me for a game ${gameMode === 'agent' ? 'vs AI' : 'vs human'} 🎮`;

  const shareData = {
    title: '♟️ Chess Arena - Play Chess Online',
    text: shareText,
    url: gameUrl
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.log('Share cancelled');
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(gameUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link');
    }
  };

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: '🐦',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(gameUrl)}`,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      name: 'Facebook',
      icon: '📘',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(gameUrl)}`,
      color: 'bg-blue-700 hover:bg-blue-800'
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(gameUrl)}`,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Reddit',
      icon: '🤖',
      url: `https://reddit.com/submit?url=${encodeURIComponent(gameUrl)}&title=${encodeURIComponent('♟️ Amazing Chess Game Online!')}`,
      color: 'bg-orange-600 hover:bg-orange-700'
    },
    {
      name: 'WhatsApp',
      icon: '💬',
      url: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${gameUrl}`)}`,
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      name: 'Telegram',
      icon: '✈️',
      url: `https://t.me/share/url?url=${encodeURIComponent(gameUrl)}&text=${encodeURIComponent(shareText)}`,
      color: 'bg-blue-400 hover:bg-blue-500'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Share Your Game! 🚀</h2>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        {gameResult && (
          <div className="bg-green-600/20 border border-green-600/30 rounded-lg p-4 mb-6">
            <p className="text-green-300 font-medium">🎉 {gameResult}</p>
            <p className="text-white/70 text-sm mt-1">
              Share your victory with the world!
            </p>
          </div>
        )}

        {/* Native Share (Mobile) */}
        {typeof window !== 'undefined' && navigator.share && (
          <button
            onClick={handleNativeShare}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg mb-4 transition-colors flex items-center justify-center gap-2"
          >
            <span>📱</span>
            Share via Device
          </button>
        )}

        {/* Copy Link */}
        <button
          onClick={handleCopyLink}
          className={`w-full py-3 px-4 rounded-lg mb-6 transition-colors flex items-center justify-center gap-2 ${
            copied 
              ? 'bg-green-600 text-white' 
              : 'bg-gray-600 hover:bg-gray-700 text-white'
          }`}
        >
          <span>{copied ? '✅' : '🔗'}</span>
          {copied ? 'Link Copied!' : 'Copy Game Link'}
        </button>

        {/* Social Platforms */}
        <div className="space-y-3">
          <h3 className="text-white font-medium mb-3">Share on Social Media:</h3>
          <div className="grid grid-cols-2 gap-3">
            {socialPlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${platform.color} text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium`}
              >
                <span>{platform.icon}</span>
                {platform.name}
              </a>
            ))}
          </div>
        </div>

        {/* Invite Friends */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <h3 className="text-white font-medium mb-3">Invite Friends to Play:</h3>
          <div className="bg-slate-700 rounded-lg p-4">
            <p className="text-white/70 text-sm mb-3">
              Send this message to challenge your friends:
            </p>
            <div className="bg-slate-600 rounded p-3 text-sm text-white">
              "Hey! 👋 Want to play chess? I found this awesome online chess game. 
              {gameMode === 'agent' ? ' You can play against AI or ' : ' '}
              Let's have a match! ♟️ {gameUrl}"
            </div>
            <button
              onClick={() => {
                const inviteText = `Hey! 👋 Want to play chess? I found this awesome online chess game. ${gameMode === 'agent' ? 'You can play against AI or ' : ''}Let's have a match! ♟️ ${gameUrl}`;
                navigator.clipboard.writeText(inviteText);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors text-sm"
            >
              {copied ? '✅ Copied!' : '📋 Copy Invite Message'}
            </button>
          </div>
        </div>

        {/* Game Stats to Share */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <h3 className="text-white font-medium mb-3">Game Features to Highlight:</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-slate-700 rounded p-2 text-center">
              <div className="text-lg">🤖</div>
              <div className="text-white/70">AI Opponent</div>
            </div>
            <div className="bg-slate-700 rounded p-2 text-center">
              <div className="text-lg">👥</div>
              <div className="text-white/70">Multiplayer</div>
            </div>
            <div className="bg-slate-700 rounded p-2 text-center">
              <div className="text-lg">🎮</div>
              <div className="text-white/70">Free to Play</div>
            </div>
            <div className="bg-slate-700 rounded p-2 text-center">
              <div className="text-lg">📱</div>
              <div className="text-white/70">Mobile Ready</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
