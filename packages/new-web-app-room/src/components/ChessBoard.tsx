'use client';

import { useState, useEffect, useCallback } from 'react';

interface ChessBoardProps {
  gameMode: 'player' | 'agent';
  onGameEnd: (result: string) => void;
}

type PieceType = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';
type PieceColor = 'white' | 'black';

interface Piece {
  type: PieceType;
  color: PieceColor;
}

type Board = (Piece | null)[][];

const initialBoard: Board = [
  [
    { type: 'rook', color: 'black' },
    { type: 'knight', color: 'black' },
    { type: 'bishop', color: 'black' },
    { type: 'queen', color: 'black' },
    { type: 'king', color: 'black' },
    { type: 'bishop', color: 'black' },
    { type: 'knight', color: 'black' },
    { type: 'rook', color: 'black' }
  ],
  Array(8).fill(null).map(() => ({ type: 'pawn', color: 'black' })),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null).map(() => ({ type: 'pawn', color: 'white' })),
  [
    { type: 'rook', color: 'white' },
    { type: 'knight', color: 'white' },
    { type: 'bishop', color: 'white' },
    { type: 'queen', color: 'white' },
    { type: 'king', color: 'white' },
    { type: 'bishop', color: 'white' },
    { type: 'knight', color: 'white' },
    { type: 'rook', color: 'white' }
  ]
];

const pieceSymbols: Record<PieceType, Record<PieceColor, string>> = {
  king: { white: '♔', black: '♚' },
  queen: { white: '♕', black: '♛' },
  rook: { white: '♖', black: '♜' },
  bishop: { white: '♗', black: '♝' },
  knight: { white: '♘', black: '♞' },
  pawn: { white: '♙', black: '♟' }
};

export default function ChessBoard({ gameMode, onGameEnd }: ChessBoardProps) {
  const [board, setBoard] = useState<Board>(initialBoard);
  const [currentPlayer, setCurrentPlayer] = useState<PieceColor>('white');
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null);
  const [moveCount, setMoveCount] = useState(0);
  const [capturedPieces, setCapturedPieces] = useState<{ white: Piece[], black: Piece[] }>({
    white: [],
    black: []
  });

  const makeMove = useCallback((from: [number, number], to: [number, number]) => {
    const [fromRow, fromCol] = from;
    const [toRow, toCol] = to;
    const piece = board[fromRow][fromCol];
    const targetPiece = board[toRow][toCol];

    if (!piece) return;

    const newBoard = board.map(row => [...row]);
    
    // Capture piece if present
    if (targetPiece) {
      setCapturedPieces(prev => ({
        ...prev,
        [targetPiece.color]: [...prev[targetPiece.color], targetPiece]
      }));
    }

    // Move piece
    newBoard[toRow][toCol] = piece;
    newBoard[fromRow][fromCol] = null;

    setBoard(newBoard);
    setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
    setMoveCount(prev => prev + 1);
    setSelectedSquare(null);

    // Simple game end detection
    if (moveCount > 20 && Math.random() < 0.1) {
      const winner = Math.random() < 0.5 ? 'white' : 'black';
      onGameEnd(`${winner === 'white' ? 'White' : 'Black'} wins!`);
    }
  }, [board, currentPlayer, moveCount, onGameEnd]);

  // Simple AI move for agent mode
  const makeAIMove = useCallback(() => {
    if (gameMode !== 'agent' || currentPlayer !== 'black') return;

    setTimeout(() => {
      // Simple AI: find all possible moves and pick a random one
      const possibleMoves: Array<{ from: [number, number], to: [number, number] }> = [];
      
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = board[row][col];
          if (piece && piece.color === 'black') {
            // Simple move validation - just check if target square is empty or has opponent piece
            for (let targetRow = 0; targetRow < 8; targetRow++) {
              for (let targetCol = 0; targetCol < 8; targetCol++) {
                const targetPiece = board[targetRow][targetCol];
                if (!targetPiece || targetPiece.color !== 'black') {
                  possibleMoves.push({ from: [row, col], to: [targetRow, targetCol] });
                }
              }
            }
          }
        }
      }

      if (possibleMoves.length > 0) {
        const randomMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
        makeMove(randomMove.from, randomMove.to);
      }
    }, 1000);
  }, [gameMode, currentPlayer, board, makeMove]);

  useEffect(() => {
    if (gameMode === 'agent' && currentPlayer === 'black') {
      makeAIMove();
    }
  }, [currentPlayer, gameMode, makeAIMove]);

  const handleSquareClick = (row: number, col: number) => {
    if (gameMode === 'agent' && currentPlayer === 'black') return; // Don't allow moves during AI turn

    if (selectedSquare) {
      const [selectedRow, selectedCol] = selectedSquare;
      if (selectedRow === row && selectedCol === col) {
        setSelectedSquare(null); // Deselect
      } else {
        makeMove(selectedSquare, [row, col]);
      }
    } else {
      const piece = board[row][col];
      if (piece && piece.color === currentPlayer) {
        setSelectedSquare([row, col]);
      }
    }
  };

  const resetGame = () => {
    setBoard(initialBoard);
    setCurrentPlayer('white');
    setSelectedSquare(null);
    setMoveCount(0);
    setCapturedPieces({ white: [], black: [] });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
      {/* Game Info */}
      <div className="bg-white/10 rounded-lg p-6 min-w-[250px]">
        <h3 className="text-xl font-bold mb-4">Game Status</h3>
        <div className="space-y-3">
          <p>Current Turn: <span className="font-bold">{currentPlayer === 'white' ? 'White' : 'Black'}</span></p>
          <p>Move Count: <span className="font-bold">{moveCount}</span></p>
          <p>Mode: <span className="font-bold">{gameMode === 'player' ? 'Player vs Player' : 'vs AI Agent'}</span></p>
        </div>
        
        <button
          onClick={resetGame}
          className="mt-6 w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
        >
          Reset Game
        </button>

        {/* Captured Pieces */}
        <div className="mt-6">
          <h4 className="font-bold mb-2">Captured</h4>
          <div className="space-y-2">
            <div>
              <span className="text-sm text-white/70">White:</span>
              <div className="flex flex-wrap gap-1">
                {capturedPieces.white.map((piece, index) => (
                  <span key={index} className="text-lg">
                    {pieceSymbols[piece.type][piece.color]}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-sm text-white/70">Black:</span>
              <div className="flex flex-wrap gap-1">
                {capturedPieces.black.map((piece, index) => (
                  <span key={index} className="text-lg">
                    {pieceSymbols[piece.type][piece.color]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chess Board */}
      <div className="bg-white/10 p-6 rounded-lg">
        <div className="grid grid-cols-8 gap-0 border-2 border-white/20 rounded-lg overflow-hidden">
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const isLight = (rowIndex + colIndex) % 2 === 0;
              const isSelected = selectedSquare && selectedSquare[0] === rowIndex && selectedSquare[1] === colIndex;
              
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`
                    w-16 h-16 flex items-center justify-center cursor-pointer text-4xl
                    transition-all duration-200 hover:scale-105
                    ${isLight ? 'bg-amber-100' : 'bg-amber-800'}
                    ${isSelected ? 'ring-4 ring-blue-400' : ''}
                    ${piece && piece.color === currentPlayer ? 'hover:bg-green-300' : ''}
                  `}
                  onClick={() => handleSquareClick(rowIndex, colIndex)}
                >
                  {piece && (
                    <span className={`${piece.color === 'white' ? 'text-white' : 'text-black'} drop-shadow-lg`}>
                      {pieceSymbols[piece.type][piece.color]}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}







