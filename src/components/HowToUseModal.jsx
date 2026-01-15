import React from 'react'
import { motion } from 'framer-motion'
import { FiX, FiTarget, FiBook, FiUsers, FiCheckCircle, FiHelpCircle, FiZap } from 'react-icons/fi'

const HowToUseModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="glass-card max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border-slate-700/50 shadow-[0_0_50px_rgba(34,211,238,0.15)]"
      >
        <div className="p-8 border-b border-slate-800/50 flex justify-between items-center bg-slate-900/40">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-lg">
              <FiZap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight leading-none">Power Guide</h2>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Mastering English Expressions</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 hover:bg-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all border border-transparent hover:border-slate-700">
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <div className="p-10 overflow-y-auto space-y-8 custom-scrollbar">
          <section className="grid gap-6">
            <div className="flex items-start space-x-5 p-6 rounded-3xl bg-slate-900/60 border border-slate-800/50 group hover:border-cyan-500/30 transition-colors">
              <div className="p-4 bg-cyan-500/10 rounded-2xl group-hover:bg-cyan-500/20 transition-colors">
                <FiBook className="w-7 h-7 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white mb-1.5 uppercase tracking-wide">1,000+ Native Phrases</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  We've curated a massive library of idioms, phrasal verbs, and collocations that give you the "native edge" in advanced communication.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-5 p-6 rounded-3xl bg-slate-900/60 border border-slate-800/50 group hover:border-blue-500/30 transition-colors">
              <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500/20 transition-colors">
                <FiTarget className="w-7 h-7 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white mb-1.5 uppercase tracking-wide">Interactive Practice</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  Each session serves 10 randomized cards. Registered students get adaptive learning—the app focuses on expressions you haven't mastered yet.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-5 p-6 rounded-3xl bg-slate-900/60 border border-slate-800/50 group hover:border-emerald-500/30 transition-colors">
              <div className="p-4 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                <FiUsers className="w-7 h-7 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white mb-1.5 uppercase tracking-wide">Prepspire Pro Access</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  Trial mode is limited to 30 expressions. Simply log in with your registered student email to unlock the full 1000+ database instantly.
                </p>
              </div>
            </div>
          </section>

          <div className="bg-slate-950/50 p-8 rounded-3xl border border-slate-800/50 space-y-5">
            <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">Pro Tips for Mastery</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Redo sessions to cement memory.",
                "Always read Grammar Insights.",
                "Log in to save lifetime stats.",
                "Aim for C2 Proficient rank."
              ].map((tip, i) => (
                <div key={i} className="flex items-center space-x-3 text-sm text-slate-300 bg-slate-900/40 p-3 rounded-xl border border-slate-800/30">
                  <FiCheckCircle className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                  <span className="font-bold">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-900/40 border-t border-slate-800/50">
          <button onClick={onClose} className="w-full btn-primary !py-4 text-sm tracking-widest uppercase">
            Start Mastering Expressions
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default HowToUseModal