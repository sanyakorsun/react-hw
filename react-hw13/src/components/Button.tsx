import { useGame } from "../context/GameContext"


export function Button() {

  const { resetGame } = useGame()

  return (
    <button className="reset" onClick={resetGame}>Скинути гру</button>
  )
}