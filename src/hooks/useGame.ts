import { useState } from 'react'
import { validateWord } from '../services/wordApi'
import { useTimer } from './useTimer'

const TURN_SECONDS = 15

const ONLY_LETTERS = /^[a-zñáéíóúü]+$/

// Saca los tildes y diéresis, pero conserva la ñ.
const removeAccents = (text: string) =>
  text.normalize('NFD').replace(/[́̈]/g, '').normalize('NFC')

const firstLetterOf = (word: string) => removeAccents(word).at(0)

const lastLetterOf = (word: string) => removeAccents(word).at(-1)

// La API ignora los tildes, así que "árbol" y "arbol" cuentan como la misma palabra.
const isSameWord = (first: string, second: string) =>
  removeAccents(first) === removeAccents(second)

export type SubmitResult = 'accepted' | 'alreadyUsed' | 'rejected'

export const useGame = () => {
  // Identifica la partida (momento en que empezó), para guardarla en el top 10.
  const [gameId] = useState(() => Date.now())
  const [words, setWords] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const timer = useTimer(TURN_SECONDS)

  const lastWord = words.at(-1)
  const nextLetter = lastWord ? lastLetterOf(lastWord) : undefined
  const score = words.reduce((total, word) => total + word.length, 0)

  const getRuleError = (word: string): string | null => {
    if (!word) return 'Ingresá una palabra.'
    if (!ONLY_LETTERS.test(word)) return 'Solo se permiten letras.'
    if (nextLetter && firstLetterOf(word) !== nextLetter) {
      return `La palabra no respeta la regla de encadenamiento: tiene que empezar con la letra "${nextLetter.toUpperCase()}".`
    }
    return null
  }

  const submitWord = async (input: string): Promise<SubmitResult> => {
    const word = input.trim().toLowerCase().normalize('NFC')
    if (words.some((usedWord) => isSameWord(usedWord, word))) {
      setError('La palabra ya fue utilizada.')
      return 'alreadyUsed'
    }

    const ruleError = getRuleError(word)
    if (ruleError) {
      setError(ruleError)
      return 'rejected'
    }

    setIsValidating(true)
    try {
      const exists = await validateWord(word)
      if (timer.hasExpired()) return 'rejected'
      if (!exists) {
        setError('La palabra no existe.')
        return 'rejected'
      }
      setWords((previousWords) => [...previousWords, word])
      setError(null)
      timer.restart()
      return 'accepted'
    } catch {
      setError('No se pudo validar la palabra, intentá de nuevo.')
      return 'rejected'
    } finally {
      setIsValidating(false)
    }
  }

  const clearError = () => setError(null)

  return {
    gameId,
    words,
    score,
    nextLetter,
    error,
    isValidating,
    timeLeft: timer.timeLeft,
    isGameOver: timer.isOver,
    submitWord,
    clearError,
  }
}
