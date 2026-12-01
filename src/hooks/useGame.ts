import { useState } from 'react'
import { validateWord } from '../services/wordApi'

const ONLY_LETTERS = /^[a-zñáéíóúü]+$/

// Saca los tildes y diéresis, pero conserva la ñ.
const removeAccents = (text: string) =>
  text.normalize('NFD').replace(/[́̈]/g, '').normalize('NFC')

const firstLetterOf = (word: string) => removeAccents(word).at(0)

const lastLetterOf = (word: string) => removeAccents(word).at(-1)

export type SubmitResult = 'accepted' | 'alreadyUsed' | 'rejected'

export const useGame = () => {
  const [words, setWords] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isValidating, setIsValidating] = useState(false)

  const lastWord = words.at(-1)
  const nextLetter = lastWord ? lastLetterOf(lastWord) : undefined
  const score = words.reduce((total, word) => total + word.length, 0)

  const getRuleError = (word: string): string | null => {
    if (!word) return 'Ingresá una palabra'
    if (!ONLY_LETTERS.test(word)) return 'Solo se permiten letras'
    if (nextLetter && firstLetterOf(word) !== nextLetter) {
      return `Tiene que empezar con la letra "${nextLetter.toUpperCase()}"`
    }
    return null
  }

  const submitWord = async (input: string): Promise<SubmitResult> => {
    const word = input.trim().toLowerCase().normalize('NFC')
    if (words.includes(word)) {
      setError('La palabra ya fue usada')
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
      if (!exists) {
        setError('La palabra no existe')
        return 'rejected'
      }
      setWords((previousWords) => [...previousWords, word])
      setError(null)
      return 'accepted'
    } catch {
      setError('No se pudo validar la palabra, intentá de nuevo')
      return 'rejected'
    } finally {
      setIsValidating(false)
    }
  }

  const clearError = () => setError(null)

  return { words, score, nextLetter, error, isValidating, submitWord, clearError }
}
