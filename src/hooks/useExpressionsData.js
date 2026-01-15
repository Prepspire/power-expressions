import { useState, useCallback, useEffect } from 'react'
import { questionsData } from '../data/questions'

export const useExpressionsData = () => {
  const [expressions, setExpressions] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Fetch from internal file
  const fetchExpressions = useCallback(async () => {
    try {
      setIsLoading(true)
      // Simulate network delay slightly for smoother UI transition
      await new Promise(resolve => setTimeout(resolve, 500))
      setExpressions(questionsData)
    } catch (error) {
      console.error('Error loading internal expressions:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchExpressions()
  }, [fetchExpressions])

  // Since data is hardcoded, these functions are now just placeholders or session-only
  // We keep them to prevent breaking components that might call them
  const loadExpressions = useCallback(async (csvData) => {
    console.warn("Data upload is disabled in integrated mode. Edit src/data/questions.js to add data.")
    return false
  }, [])

  const clearExpressions = useCallback(async () => {
    console.warn("Data clearing is disabled in integrated mode.")
    return false
  }, [])

  return {
    expressions,
    isLoading,
    loadExpressions,
    clearExpressions
  }
}