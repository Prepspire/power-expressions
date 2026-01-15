/* Simplified and Darkened Admin Modal */
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiX, FiUsers, FiLock, FiTerminal } from 'react-icons/fi'

const AdminModal = ({ onClose, registeredUsers, expressionsCount }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (credentials.username === 'prepspire.appteam' && credentials.password === 'Start@2026') {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card max-w-2xl w-full p-8">
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-cyan-500/20">
                <FiLock className="w-8 h-8 text-cyan-500" />
              </div>
              <h2 className="text-3xl font-black text-white">Admin Terminal</h2>
              <p className="text-slate-400 mt-2 font-medium">Authorized Personnel Only</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <input 
                type="text" 
                placeholder="Terminal ID" 
                className="input-field"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              />
              <input 
                type="password" 
                placeholder="Access Key" 
                className="input-field"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              />
              {error && <p className="text-rose-500 text-sm font-bold ml-1">{error}</p>}
              <button type="submit" className="w-full btn-primary">Initialize Access</button>
              <button type="button" onClick={onClose} className="w-full text-slate-500 font-bold hover:text-white transition-colors py-2">Cancel</button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-700/50">
              <div className="flex items-center space-x-3">
                <FiTerminal className="w-6 h-6 text-cyan-500" />
                <h2 className="text-2xl font-black text-white">Console Dashboard</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white">
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Database Integrity</h3>
                <div className="text-4xl font-black text-white mb-2">{expressionsCount}</div>
                <p className="text-sm text-slate-400 font-medium">Total expressions imported and active.</p>
              </div>

              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Authorized Access</h3>
                <div className="max-h-40 overflow-y-auto space-y-2 pr-2">
                  {registeredUsers.map((email, i) => (
                    <div key={i} className="flex items-center space-x-2 text-sm font-bold text-slate-300 bg-slate-800/50 p-2 rounded-lg border border-slate-700/30">
                      <FiUsers className="w-3 h-3 text-cyan-500" />
                      <span>{email}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-rose-500/5 border border-rose-500/20 rounded-xl">
              <p className="text-xs text-rose-400 font-bold leading-relaxed">
                SYSTEM NOTE: Running in static mode. To update data permanently, synchronize source files in the development environment.
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default AdminModal