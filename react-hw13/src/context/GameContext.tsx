import { createContext, useContext, useState, type ReactNode } from "react";
import type { BoardState, Player } from "../types";
import { checkWinner } from "../utils";

interface GameContextValue {
  board: BoardState;
  currentPlayer: Player;
  winner: null | Player;
  winningLine: null | number[];
  isDraw: boolean;
  handleCellClick: (index: number) => void;
  resetGame: () => void;
}


export const GameContext = createContext<GameContextValue | null>(null)

export function GameProvider({ children }: {children: ReactNode}) {
  
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");

  const winResult = checkWinner(board);
  const winner = winResult ? winResult.winner : null;
  const winningLine = winResult ? winResult.combination : null;
  const isDraw = !winner && board.every((cell) => cell !== null);


  const handleCellClick = (index: number): void => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board]; // Імутабельна копія
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const resetGame = (): void => {
    setBoard(Array(9).fill(null));
    if (winner) {
      setCurrentPlayer(winner === "X" ? "O" : "X");
    }
  };


  return (
    <GameContext value={{ 
      board, 
      currentPlayer, 
      winner, 
      winningLine,
      isDraw,
      handleCellClick,
      resetGame
    }}>
      { children }
    </GameContext>
  )
}


export function useGame() {
  const context = useContext(GameContext)

  if (!context) {
    throw new Error("Невдалося отримати контекст")
  }

  return context
}
