import { useState } from 'react'
import GameScreen from './components/GameScreen'

function App() {
  const [gameNumber, setGameNumber] = useState(0)

  // Cambiar la key vuelve a montar la pantalla, así la partida nueva arranca de cero.
  const playAgain = () => setGameNumber((previousNumber) => previousNumber + 1)

  return <GameScreen key={gameNumber} onPlayAgain={playAgain} />
}

export default App
