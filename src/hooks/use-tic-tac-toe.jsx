import { useState } from 'react';

const useTicTacToe = (boardSize = 3) => {
  const totalCells = boardSize * boardSize;

  const initialBoard = () => Array(totalCells).fill(null);

  const [board, setBoard] = useState(initialBoard());
  const [isXNext, setIsXNext] = useState(true);

  // 🔥 Generate winning patterns dynamically for any NxN grid
  const generateWinningPatterns = () => {
    const patterns = [];

    // Rows
    for (let r = 0; r < boardSize; r++) {
      const row = [];
      for (let c = 0; c < boardSize; c++) {
        row.push(r * boardSize + c);
      }
      patterns.push(row);
    }

    // Columns
    for (let c = 0; c < boardSize; c++) {
      const col = [];
      for (let r = 0; r < boardSize; r++) {
        col.push(r * boardSize + c);
      }
      patterns.push(col);
    }

    // Diagonal 1 (top-left → bottom-right)
    const diag1 = [];
    for (let i = 0; i < boardSize; i++) {
      diag1.push(i * boardSize + i);
    }

    // Diagonal 2 (top-right → bottom-left)
    const diag2 = [];
    for (let i = 0; i < boardSize; i++) {
      diag2.push(i * boardSize + (boardSize - 1 - i));
    }

    patterns.push(diag1, diag2);

    return patterns;
  };

  const WINNING_PATTERNS = generateWinningPatterns();

  // Check Winner
  const calculateWinner = (currentBoard) => {
    for (let pattern of WINNING_PATTERNS) {
      const first = currentBoard[pattern[0]];
      if (first && pattern.every((idx) => currentBoard[idx] === first)) {
        return first;
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (calculateWinner(board) || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';

    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const getStatusMessage = () => {
    const winner = calculateWinner(board);

    if (winner) return `Player ${winner} wins!`;
    if (!board.includes(null)) return "It's a draw!";
    return `Player ${isXNext ? 'X' : 'O'} turn`;
  };

  const resetGame = () => {
    setBoard(initialBoard());
    setIsXNext(true);
  };

  return { board, handleClick, resetGame, getStatusMessage };
};

export default useTicTacToe;
