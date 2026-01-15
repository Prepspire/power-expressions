import { useState, useEffect } from 'react'
import { registeredUsers as initialRegisteredUsers } from '../data/users'

export const useUserAuth = () => {
  const [user, setUser] = useState(null)
  const [attemptCount, setAttemptCount] = useState(0)
  // We keep a local state for registered users to allow "session-based" additions if needed,
  // but primarily it comes from the file.
  const [registeredUsers, setRegisteredUsers] = useState(initialRegisteredUsers)

  useEffect(() => {
    // Load local state for auth persistence and trial tracking
    const savedUser = localStorage.getItem('prepspire_user')
    const savedAttempts = localStorage.getItem('prepspire_attempts')

    if (savedUser) setUser(savedUser)
    if (savedAttempts) setAttemptCount(parseInt(savedAttempts))
  }, [])

  const isRegistered = user && registeredUsers.includes(user)

  const login = (email) => {
    setUser(email)
    localStorage.setItem('prepspire_user', email)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('prepspire_user')
  }

  const incrementAttempt = () => {
    const newCount = attemptCount + 1
    setAttemptCount(newCount)
    localStorage.setItem('prepspire_attempts', newCount.toString())
  }

  // Explicit reset function for the reset button
  const resetAttempts = () => {
    setAttemptCount(0)
    localStorage.setItem('prepspire_attempts', '0')
  }

  // Admin functions - In static mode, these only affect the current session
  const addRegisteredUser = async (email) => {
    if (!registeredUsers.includes(email)) {
      setRegisteredUsers(prev => [...prev, email])
    }
  }

  const removeRegisteredUser = async (email) => {
    setRegisteredUsers(prev => prev.filter(u => u !== email))
  }

  const bulkAddUsers = async (emails) => {
    const newEmails = emails.filter(e => !registeredUsers.includes(e))
    if (newEmails.length > 0) {
      setRegisteredUsers(prev => [...prev, ...newEmails])
    }
  }

  return {
    user,
    isRegistered,
    attemptCount,
    registeredUsers,
    login,
    logout,
    incrementAttempt,
    resetAttempts,
    addRegisteredUser,
    removeRegisteredUser,
    bulkAddUsers
  }
}