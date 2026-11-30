import { useGame } from "../context/GameContext";
import { Cell } from "./Cell";


export function Board() {

  const { board, handleCellClick, winningLine } = useGame()

  return (
    <div className="grid grid-cols-3 gap-2.5 w-[300px] my-0 mx-auto">
      {board.map((cell, index) => (
        <Cell
          key={index}
          cell={cell}
          cellClick={() => handleCellClick(index)}
          isWinner={winningLine?.includes(index) ?? false}
        />
      ))}
    </div>
  );
}
