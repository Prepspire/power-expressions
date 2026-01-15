import { useState, useEffect, useCallback } from 'react'

export const useQuizLogic = (expressions, isRegistered, incrementAttempt) => {
  const [currentQuestions, setCurrentQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0) // Global Score
  const [sessionScore, setSessionScore] = useState(0) // Logic for current 10-set
  const [answers, setAnswers] = useState([])
  const [attemptedQuestions, setAttemptedQuestions] = useState(new Set())

  // Load persistence
  useEffect(() => {
    const savedScore = localStorage.getItem('prepspire_score')
    const savedAttempted = localStorage.getItem('prepspire_attempted')
    if (savedScore) setScore(parseInt(savedScore))
    if (savedAttempted) {
      try {
        setAttemptedQuestions(new Set(JSON.parse(savedAttempted)))
      } catch (e) {
        setAttemptedQuestions(new Set())
      }
    }
  }, [])

  const shuffleArray = (array) => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const generateNewQuestions = useCallback((forceClean = false) => {
    if (!expressions || expressions.length === 0) return
    
    // If resetting, we ignore current progress to provide fresh items immediately
    const progressPool = forceClean ? new Set() : attemptedQuestions
    let pool = [...expressions]
    
    if (isRegistered) {
      const unattempted = expressions.filter(expr => !progressPool.has(expr.expression))
      pool = unattempted.length > 0 ? unattempted : expressions
    } else {
      pool = expressions.slice(0, 30)
    }

    const selected = shuffleArray(pool).slice(0, 10)
    const formatted = selected.map(expr => ({
      ...expr,
      options: shuffleArray([
        { sentence: expr.correct_sentence, isCorrect: true },
        { sentence: expr.incorrect_1, isCorrect: false },
        { sentence: expr.incorrect_2, isCorrect: false },
        { sentence: expr.incorrect_3, isCorrect: false }
      ])
    }))

    setCurrentQuestions(formatted)
    setCurrentQuestionIndex(0)
    setSessionScore(0)
    setAnswers([])
  }, [expressions, isRegistered, attemptedQuestions])

  useEffect(() => {
    if (expressions.length > 0 && currentQuestions.length === 0) {
      generateNewQuestions()
    }
  }, [expressions, generateNewQuestions, currentQuestions.length])

  const answerQuestion = (isCorrect) => {
    const currentQuestion = currentQuestions[currentQuestionIndex]
    const points = isCorrect ? 1 : -1
    
    // Update Global Score Persistence
    setScore(prev => {
      const next = prev + points
      localStorage.setItem('prepspire_score', next.toString())
      return next
    })
    
    setSessionScore(prev => prev + points)
    setAnswers(prev => [...prev, { expression: currentQuestion.expression, correct: isCorrect }])

    // Track progress
    const nextAttempted = new Set(attemptedQuestions)
    nextAttempted.add(currentQuestion.expression)
    setAttemptedQuestions(nextAttempted)
    localStorage.setItem('prepspire_attempted', JSON.stringify([...nextAttempted]))

    if (!isRegistered) incrementAttempt()
  }

  const resetScore = () => {
    // CRITICAL: Reset everything
    localStorage.removeItem('prepspire_score')
    localStorage.removeItem('prepspire_attempted')
    setScore(0)
    setSessionScore(0)
    setAnswers([])
    setAttemptedQuestions(new Set())
    generateNewQuestions(true)
  }

  return {
    currentQuestions,
    currentQuestionIndex,
    score,
    sessionScore,
    answers,
    generateNewQuestions,
    answerQuestion,
    resetScore,
    nextQuestion: () => setCurrentQuestionIndex(prev => prev + 1)
  }
}