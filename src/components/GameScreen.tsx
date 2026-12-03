import { useEffect } from 'react'
import { useGame } from '../hooks/useGame'
import { useLeaderboard } from '../hooks/useLeaderboard'
import GameOver from './GameOver'
import GameStats from './GameStats'
import Leaderboard from './Leaderboard'
import WordChain from './WordChain'
import WordForm from './WordForm'

type GameScreenProps = {
  onPlayAgain: () => void
}

function GameScreen({ onPlayAgain }: GameScreenProps) {
  const {
    gameId,
    words,
    score,
    nextLetter,
    error,
    isValidating,
    timeLeft,
    isGameOver,
    submitWord,
    clearError,
  } = useGame()
  const { entries, addEntry } = useLeaderboard()

  useEffect(() => {
    if (isGameOver && words.length > 0) {
      addEntry({ id: gameId, score, wordCount: words.length, date: Date.now() })
    }
  }, [isGameOver, gameId, score, words.length, addEntry])

  const isTopScore = entries.some(({ id }) => id === gameId)

  return (
    <main className="container py-4">
      <div className="col-lg-8 mx-auto d-flex flex-column gap-4">
        <h1 className="text-center">
          <i className="bi bi-link-45deg me-2" />
          Palabras Encadenadas
        </h1>

        <GameStats score={score} wordCount={words.length} timeLeft={timeLeft} />

        {isGameOver ? (
          <GameOver
            score={score}
            wordCount={words.length}
            isTopScore={isTopScore}
            onPlayAgain={onPlayAgain}
          />
        ) : (
          <div className="card">
            <div className="card-body">
              <WordForm
                nextLetter={nextLetter}
                error={error}
                isValidating={isValidating}
                onSubmit={submitWord}
                onInputChange={clearError}
              />
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-header">Cadena</div>
          <div className="card-body">
            <WordChain words={words} />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <i className="bi bi-trophy-fill text-warning me-2" />
            Top 10
          </div>
          <div className="card-body">
            <Leaderboard entries={entries} currentGameId={gameId} />
          </div>
        </div>
      </div>
    </main>
  )
}

export default GameScreen
