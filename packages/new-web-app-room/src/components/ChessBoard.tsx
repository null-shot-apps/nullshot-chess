'use client';

import { useState, useEffect } from 'react';

const initialBoard = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

const pieceSymbols = {
  'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
  'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
};

interface ChessBoardProps {
  mode: 'player' | 'agent';
  onGameEnd: (winner: string, moves: number) => void;
  onMoveCount: (moves: number) => void;
}

export default function ChessBoard({ mode, onGameEnd, onMoveCount }: ChessBoardProps) {
  const [board, setBoard] = useState(initialBoard);
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<'white' | 'black'>('white');
  const [moveCount, setMoveCount] = useState(0);
  const [gameHistory, setGameHistory] = useState<string[]>([]);

  useEffect(() => {
    onMoveCount(moveCount);
  }, [moveCount, onMoveCount]);

  const isWhitePiece = (piece: string | null) => {
    return piece && piece === piece.toUpperCase();
  };

  const isValidMove = (fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    // Basic validation - in a real chess game, you'd implement proper chess rules
    const piece = board[fromRow][fromCol];
    if (!piece) return false;
    
    const isWhite = isWhitePiece(piece);
    if ((currentPlayer === 'white' && !isWhite) || (currentPlayer === 'black' && isWhite)) {
      return false;
    }

    // Don't capture own pieces
    const targetPiece = board[toRow][toCol];
    if (targetPiece && isWhitePiece(targetPiece) === isWhite) {
      return false;
    }

    return true;
  };

  const makeMove = (fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    if (!isValidMove(fromRow, fromCol, toRow, toCol)) return false;

    const newBoard = board.map(row => [...row]);
    const piece = newBoard[fromRow][fromCol];
    const capturedPiece = newBoard[toRow][toCol];
    
    newBoard[toRow][toCol] = piece;
    newBoard[fromRow][fromCol] = null;

    setBoard(newBoard);
    setMoveCount(prev => prev + 1);
    setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
    
    // Add move to history
    const moveNotation = `${piece}${String.fromCharCode(97 + fromCol)}${8 - fromRow}-${String.fromCharCode(97 + toCol)}${8 - toRow}`;
    setGameHistory(prev => [...prev, moveNotation]);

    // Check for game end (simplified - just check if king is captured)
    if (capturedPiece === 'K') {
      onGameEnd('Black', moveCount + 1);
    } else if (capturedPiece === 'k') {
      onGameEnd('White', moveCount + 1);
    }

    return true;
  };

  const makeAIMove = () => {
    // Simple AI: make a random valid move
    const blackPieces: [number, number][] = [];
    
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col];
        if (piece && !isWhitePiece(piece)) {
          blackPieces.push([row, col]);
        }
      }
    }

    // Try to make a random valid move
    for (let attempts = 0; attempts < 100; attempts++) {
      const randomPiece = blackPieces[Math.floor(Math.random() * blackPieces.length)];
      const [fromRow, fromCol] = randomPiece;
      
      const toRow = Math.floor(Math.random() * 8);
      const toCol = Math.floor(Math.random() * 8);
      
      if (makeMove(fromRow, fromCol, toRow, toCol)) {
        break;
      }
    }
  };

  useEffect(() => {
    if (mode === 'agent' && currentPlayer === 'black') {
      const timer = setTimeout(makeAIMove, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, mode, board]);

  const handleSquareClick = (row: number, col: number) => {
    if (mode === 'agent' && currentPlayer === 'black') return; // Don't allow moves during AI turn

    if (selectedSquare) {
      const [selectedRow, selectedCol] = selectedSquare;
      if (selectedRow === row && selectedCol === col) {
        setSelectedSquare(null); // Deselect
      } else {
        makeMove(selectedRow, selectedCol, row, col);
        setSelectedSquare(null);
      }
    } else {
      const piece = board[row][col];
      if (piece && ((currentPlayer === 'white' && isWhitePiece(piece)) || 
                   (currentPlayer === 'black' && !isWhitePiece(piece)))) {
        setSelectedSquare([row, col]);
      }
    }
  };

  const resetGame = () => {
    setBoard(initialBoard);
    setSelectedSquare(null);
    setCurrentPlayer('white');
    setMoveCount(0);
    setGameHistory([]);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-center">
        <p className="text-lg">Current Player: <span className="font-bold text-yellow-400">{currentPlayer}</span></p>
        {mode === 'agent' && currentPlayer === 'black' && (
          <p className="text-sm text-gray-400">AI is thinking...</p>
        )}
      </div>
      
      <div className="grid grid-cols-8 gap-0 border-2 border-gray-600 bg-gray-800 p-2 rounded-lg">
        {board.map((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0;
            const isSelected = selectedSquare && selectedSquare[0] === rowIndex && selectedSquare[1] === colIndex;
            
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`
                  w-12 h-12 flex items-center justify-center cursor-pointer text-2xl font-bold
                  ${isLight ? 'bg-amber-100' : 'bg-amber-800'}
                  ${isSelected ? 'ring-4 ring-yellow-400' : ''}
                  hover:brightness-110 transition-all
                `}
                onClick={() => handleSquareClick(rowIndex, colIndex)}
              >
                {piece && pieceSymbols[piece]}
              </div>
            );
          })
        )}
      </div>

      <button
        onClick={resetGame}
        className="mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
      >
        Reset Game
      </button>
    </div>
  );
}
