import React, { useState } from 'react'
import { HashRouter as Router } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import QuizInterface from './components/QuizInterface'
import LoginModal from './components/LoginModal'
import AdminModal from './components/AdminModal'
import HowToUseModal from './components/HowToUseModal'
import ScoreModal from './components/ScoreModal'
import { useExpressionsData } from './hooks/useExpressionsData'
import { useUserAuth } from './hooks/useUserAuth'
import { useQuizLogic } from './hooks/useQuizLogic'

function App() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [showHowToUseModal, setShowHowToUseModal] = useState(false)
  const [showScoreModal, setShowScoreModal] = useState(false)

  const { expressions, isLoading } = useExpressionsData()
  const { user, isRegistered, attemptCount, login, logout, incrementAttempt, registeredUsers } = useUserAuth()
  
  const { 
    currentQuestions, 
    currentQuestionIndex, 
    score, 
    sessionScore, 
    answers, 
    generateNewQuestions, 
    answerQuestion, 
    resetScore, 
    nextQuestion 
  } = useQuizLogic(expressions, isRegistered, incrementAttempt)

  const handleScoreReset = () => {
    if (window.confirm("Are you sure you want to reset all scores? This will wipe your global progress.")) {
      resetScore()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-cyan-500/30">
        <Header 
          user={user} 
          isRegistered={isRegistered} 
          attemptCount={attemptCount} 
          score={score} 
          onLogin={() => setShowLoginModal(true)} 
          onLogout={logout} 
          onAdminClick={() => setShowAdminModal(true)}
          onHowToUse={() => setShowHowToUseModal(true)}
          onResetScore={handleScoreReset}
        />

        <main className="container mx-auto px-4 pt-12 flex-grow">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-slate-800 rounded-full" />
                <div className="absolute inset-0 w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Syncing Database...</p>
            </div>
          ) : !isRegistered && attemptCount >= 30 ? (
            <div className="glass-card max-w-2xl mx-auto p-12 text-center border-rose-500/20 shadow-rose-500/5">
              <div className="w-24 h-24 bg-rose-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-rose-500/30">
                <span className="text-5xl">🔒</span>
              </div>
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight uppercase">Terminal Locked</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-md mx-auto font-medium">
                Trial access exhausted. Please log in with your <span className="text-cyan-400">Prepspire</span> student credentials to unlock the full database.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => setShowLoginModal(true)} className="btn-primary !px-12">Student Login</button>
                <button onClick={handleScoreReset} className="btn-secondary px-8">Reset Progress</button>
              </div>
            </div>
          ) : (
            <QuizInterface 
              questions={currentQuestions} 
              currentIndex={currentQuestionIndex} 
              onAnswer={answerQuestion} 
              onNext={nextQuestion}
              onSessionComplete={() => setShowScoreModal(true)}
              sessionScore={sessionScore}
            />
          )}
        </main>

        <Footer />

        <AnimatePresence>
          {showLoginModal && (
            <LoginModal onClose={() => setShowLoginModal(false)} onLogin={login} />
          )}
          {showAdminModal && (
            <AdminModal 
              onClose={() => setShowAdminModal(false)} 
              registeredUsers={registeredUsers}
              expressionsCount={expressions.length}
            />
          )}
          {showHowToUseModal && (
            <HowToUseModal onClose={() => setShowHowToUseModal(false)} />
          )}
          {showScoreModal && (
            <ScoreModal 
              sessionScore={sessionScore} 
              answers={answers} 
              onContinue={() => {
                setShowScoreModal(false)
                generateNewQuestions()
              }} 
            />
          )}
        </AnimatePresence>
      </div>
    </Router>
  )
}

export default App