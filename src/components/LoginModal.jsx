import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiX, FiMail, FiShield, FiArrowRight } from 'react-icons/fi'

const LoginModal = ({ onClose, onLogin }) => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) {
      setError('Email is required')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }
    onLogin(email.trim())
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        className="glass-card max-w-md w-full overflow-hidden"
      >
        <div className="p-8 text-center bg-slate-900/50 border-b border-slate-800">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/20">
            <FiShield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tight">Student Login</h2>
          <p className="text-slate-400 text-sm mt-2">Access the full database of 1000+ expressions</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Prepspire Email</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  placeholder="yourname@student.com"
                  className="input-field !pl-12"
                />
              </div>
              {error && <p className="text-rose-500 text-xs font-bold mt-1 px-1">{error}</p>}
            </div>

            <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
              <span>Verify Access</span>
              <FiArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-center">
            <p className="text-xs text-slate-400 font-medium">
              Not a student yet? Contact <span className="text-cyan-400 font-bold">admin@prepspire.com</span> to register and unlock full access.
            </p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 text-slate-500 hover:text-white font-bold text-sm transition-colors border-t border-slate-800"
        >
          Cancel and return to trial
        </button>
      </motion.div>
    </div>
  )
}

export default LoginModal