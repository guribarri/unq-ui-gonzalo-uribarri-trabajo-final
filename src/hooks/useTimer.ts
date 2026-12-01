import { useEffect, useState } from 'react'

const TICK_MS = 200

const secondsUntil = (deadline: number) =>
  Math.max(0, Math.ceil((deadline - Date.now()) / 1000))

export const useTimer = (durationSeconds: number) => {
  const [deadline, setDeadline] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(durationSeconds)

  useEffect(() => {
    if (deadline === null) return

    const intervalId = setInterval(() => {
      const remaining = secondsUntil(deadline)
      setTimeLeft(remaining)
      if (remaining === 0) clearInterval(intervalId)
    }, TICK_MS)

    return () => clearInterval(intervalId)
  }, [deadline])

  const restart = () => {
    setDeadline(Date.now() + durationSeconds * 1000)
    setTimeLeft(durationSeconds)
  }

  // Se fija en el momento en que se llama, sin esperar al próximo tick.
  const hasExpired = () => deadline !== null && Date.now() >= deadline

  const isRunning = deadline !== null && timeLeft > 0
  const isOver = deadline !== null && timeLeft === 0

  return { timeLeft, isRunning, isOver, restart, hasExpired }
}
