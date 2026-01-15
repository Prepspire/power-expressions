import React from 'react'
import { motion } from 'framer-motion'
import { FiTrendingUp, FiCheckCircle, FiXCircle, FiAward, FiArrowRight } from 'react-icons/fi'

const ScoreModal = ({ sessionScore, answers, onContinue }) => {
  const correctCount = answers.filter(a => a.correct).length
  const accuracy = Math.round((correctCount / answers.length) * 100)

  const getRank = (score) => {
    if (score >= 8) return { level: 'C2 Proficient', desc: 'Exceptional mastery of native nuances.', color: 'text-purple-400', icon: '🏆' }
    if (score >= 6) return { level: 'C1 Advanced', desc: 'Strong grasp of complex expressions.', color: 'text-blue-400', icon: '🥇' }
    if (score >= 4) return { level: 'B2 Upper Int.', desc: 'Confident usage in most contexts.', color: 'text-cyan-400', icon: '🥈' }
    return { level: 'Learning Mode', desc: 'Keep practicing to unlock advanced levels.', color: 'text-slate-400', icon: '📚' }
  }

  const rank = getRank(correctCount)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="glass-card max-w-md w-full overflow-hidden"
      >
        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-8 text-center text-white relative">
          <div className="text-5xl mb-4">{rank.icon}</div>
          <h2 className="text-3xl font-black tracking-tight">Session Complete!</h2>
          <p className="text-cyan-100 mt-2 font-medium opacity-80">You're making great progress.</p>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50 text-center">
              <span className="text-[10px] block text-slate-500 font-black uppercase mb-1">Session Score</span>
              <span className="text-3xl font-black text-cyan-400">{sessionScore}</span>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50 text-center">
              <span className="text-[10px] block text-slate-500 font-black uppercase mb-1">Accuracy</span>
              <span className="text-3xl font-black text-white">{accuracy}%</span>
            </div>
          </div>

          <div className="flex justify-around py-4 border-y border-slate-700/30">
            <div className="flex items-center space-x-2">
              <FiCheckCircle className="text-emerald-500 w-5 h-5" />
              <span className="text-slate-200 font-bold">{correctCount} Correct</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiXCircle className="text-rose-500 w-5 h-5" />
              <span className="text-slate-200 font-bold">{answers.length - correctCount} Misused</span>
            </div>
          </div>

          <div className="p-5 bg-slate-900/80 border border-slate-700 rounded-2xl">
            <div className="flex items-center space-x-3 mb-2">
              <FiAward className={`w-5 h-5 ${rank.color}`} />
              <h4 className={`font-black text-lg ${rank.color}`}>{rank.level}</h4>
            </div>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">{rank.desc}</p>
          </div>

          <button 
            onClick={onContinue}
            className="w-full btn-primary flex items-center justify-center space-x-2 py-4"
          >
            <span>Next Practice Set</span>
            <FiArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default ScoreModal