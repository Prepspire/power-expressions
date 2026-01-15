import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiEye, FiBook, FiChevronRight } from 'react-icons/fi'
import SafeIcon from '../common/SafeIcon'

const QuizInterface = ({ questions, currentIndex, onAnswer, onNext, onSessionComplete, sessionScore }) => {
  const [showMeaning, setShowMeaning] = useState(false)
  const [showGrammar, setShowGrammar] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answered, setAnswered] = useState(false)

  if (!questions || questions.length === 0) return null
  const currentQuestion = questions[currentIndex]
  if (!currentQuestion) return null

  const handleAnswerSelect = (index, isCorrect) => {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)
    onAnswer(isCorrect)

    setTimeout(() => {
      if (currentIndex === 9) onSessionComplete()
      else handleNext()
    }, 4000)
  }

  const handleNext = () => {
    setSelectedAnswer(null)
    setAnswered(false)
    setShowMeaning(false)
    setShowGrammar(false)
    onNext()
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Session Progress Tracker */}
      <div className="glass-card p-6 border-slate-700/50 shadow-inner bg-slate-950/40">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Practice Module</span>
            <h3 className="text-xl font-black text-white">Expression {currentIndex + 1} <span className="text-slate-600">/ 10</span></h3>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Session Score</span>
            <div className="text-3xl font-black text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
              {sessionScore > 0 ? `+${sessionScore}` : sessionScore}
            </div>
          </div>
        </div>
        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / 10) * 100}%` }}
            transition={{ type: "spring", stiffness: 45 }}
          />
        </div>
      </div>

      {/* Question Terminal */}
      <div className="glass-card overflow-hidden !bg-slate-900/60 border-2 border-slate-800/80 shadow-2xl">
        <div className="p-8 md:p-12">
          <div className="mb-10">
            <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-8 mb-8">
              <div className="flex-1">
                <span className="category-badge mb-4 inline-block px-4 py-1.5">{currentQuestion.category}</span>
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  "{currentQuestion.expression}"
                </h2>
              </div>
              
              {/* Insight Tabs */}
              <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-2xl border-2 border-slate-800 shadow-2xl shrink-0">
                <button 
                  onClick={() => {setShowMeaning(!showMeaning); setShowGrammar(false);}} 
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${showMeaning ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.4)]' : 'text-slate-100 hover:text-white hover:bg-slate-800 border-2 border-slate-700'}`}
                >
                  <SafeIcon icon={FiEye} className="w-4 h-4" />
                  <span>Meaning</span>
                </button>
                <button 
                  onClick={() => {setShowGrammar(!showGrammar); setShowMeaning(false);}} 
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${showGrammar ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'text-slate-100 hover:text-white hover:bg-slate-800 border-2 border-slate-700'}`}
                >
                  <SafeIcon icon={FiBook} className="w-4 h-4" />
                  <span>Grammar</span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {showMeaning && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                  className="p-6 bg-cyan-950/40 border-2 border-cyan-500/40 rounded-2xl mb-8 shadow-lg"
                >
                  <span className="text-cyan-400 font-black text-[10px] uppercase tracking-widest block mb-2">Core Definition</span>
                  <p className="text-cyan-50 text-base md:text-lg font-black leading-relaxed">{currentQuestion.meaning}</p>
                </motion.div>
              )}
              {showGrammar && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                  className="p-6 bg-blue-950/40 border-2 border-blue-500/40 rounded-2xl mb-8 shadow-lg"
                >
                  <span className="text-blue-400 font-black text-[10px] uppercase tracking-widest block mb-2">Usage Insight</span>
                  <p className="text-blue-50 text-base md:text-lg font-black leading-relaxed">{currentQuestion.grammar_insight}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* High Visibility Answer Grid - Optimized Text Contrast */}
          <div className="grid gap-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index, option.isCorrect)}
                disabled={answered}
                className={`group p-6 rounded-2xl border-2 text-left transition-all duration-300 ${
                  !answered ? 'bg-slate-900 border-slate-700 hover:border-cyan-500 hover:bg-slate-800 shadow-xl' :
                  index === selectedAnswer ? (option.isCorrect ? 'bg-emerald-500/30 border-emerald-500 text-emerald-50' : 'bg-rose-500/30 border-rose-500 text-rose-50') :
                  option.isCorrect ? 'bg-emerald-500/10 border-emerald-500/60 text-emerald-400' : 'bg-slate-950/50 border-slate-900 text-slate-700 opacity-20'
                }`}
              >
                <div className="flex items-start space-x-5">
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black border-2 transition-all ${answered ? 'opacity-40' : 'bg-slate-950 border-slate-700 group-hover:border-cyan-500 text-slate-100 group-hover:text-cyan-400'}`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className={`pt-2 text-base md:text-lg font-black leading-relaxed flex-1 ${!answered ? 'text-slate-100' : ''}`}>
                    {option.sentence}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {answered && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="mt-12 pt-8 border-t-2 border-slate-800 flex items-center justify-between"
            >
               <div className="flex items-center space-x-4">
                 <div className={`w-3 h-3 rounded-full ${currentQuestion.options[selectedAnswer].isCorrect ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)]'}`} />
                 <span className={`text-xs font-black uppercase tracking-[0.2em] ${currentQuestion.options[selectedAnswer].isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                   {currentQuestion.options[selectedAnswer].isCorrect ? 'Accuracy Confirmed' : 'Logic Discrepancy'}
                 </span>
               </div>
               <button onClick={handleNext} className="btn-primary !py-3 !px-10 flex items-center group text-xs tracking-widest uppercase">
                 Continue <SafeIcon icon={FiChevronRight} className="ml-2 group-hover:translate-x-1 transition-transform" />
               </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default QuizInterface