import React from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiLogOut, FiZap, FiSettings, FiHelpCircle } from 'react-icons/fi'
import SafeIcon from '../common/SafeIcon'

const Header = ({ user, isRegistered, attemptCount, score, onLogin, onLogout, onAdminClick, onHowToUse, onResetScore }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-2xl border-b border-slate-800/60 shadow-2xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Branding with Prepspire Maker Tag */}
          <motion.div 
            className="flex items-center space-x-4 cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => window.location.reload()}
          >
            <div className="relative bg-slate-900 p-3 rounded-2xl border border-slate-700/50 shadow-lg">
              <SafeIcon icon={FiZap} className="w-7 h-7 text-cyan-400 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black tracking-tighter text-white leading-none">
                POWER <span className="text-cyan-400">ENGLISH</span>
              </h1>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Crafted by</span>
                <span className="text-[9px] font-black text-cyan-500/80 uppercase tracking-[0.2em]">PREPSPIRE</span>
              </div>
            </div>
          </motion.div>

          {/* Controls & Navigation */}
          <div className="flex items-center justify-between lg:justify-end space-x-3 md:space-x-4">
            
            {/* Stats */}
            <div className="hidden sm:flex items-center space-x-2 bg-slate-900/80 rounded-2xl p-1.5 border border-slate-800/50">
              <div className="px-4 py-1 text-center border-r border-slate-800">
                <span className="text-[8px] block text-slate-500 font-black uppercase tracking-widest">Global Score</span>
                <span className="text-lg font-black text-cyan-400 leading-none">{score}</span>
              </div>
              <div className="px-4 py-1 text-center font-black">
                <span className="text-[8px] block text-slate-500 uppercase tracking-widest">Access</span>
                <span className={`text-[10px] uppercase ${isRegistered ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {isRegistered ? 'Unlimited' : `${attemptCount}/30 trial`}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 md:space-x-3">
              {/* Reset */}
              <button 
                onClick={onResetScore}
                className="px-4 py-2 bg-slate-900 hover:bg-rose-500/10 border-2 border-slate-700 hover:border-rose-500/50 rounded-xl transition-all group active:scale-95"
              >
                <span className="text-[9px] md:text-[10px] font-black text-slate-200 group-hover:text-rose-400 uppercase tracking-widest whitespace-nowrap">Reset</span>
              </button>

              {/* How To Use */}
              <button 
                onClick={onHowToUse}
                className="px-4 py-2 bg-slate-900 hover:bg-cyan-500/10 border-2 border-slate-700 hover:border-cyan-500/50 rounded-xl transition-all group active:scale-95 flex items-center space-x-2"
              >
                <SafeIcon icon={FiHelpCircle} className="w-4 h-4 text-cyan-500" />
                <span className="text-[9px] md:text-[10px] font-black text-slate-200 group-hover:text-cyan-400 uppercase tracking-widest whitespace-nowrap">Help</span>
              </button>

              <div className="w-px h-8 bg-slate-800 mx-1" />

              {/* Auth Session */}
              {user ? (
                <div className="flex items-center space-x-2 bg-emerald-500/5 px-3 py-2 rounded-xl border border-emerald-500/20">
                  <div className="hidden xl:block text-right mr-1 leading-none">
                    <p className="text-[8px] text-slate-500 font-black uppercase mb-1">Authenticated</p>
                    <p className="text-xs font-bold text-emerald-400">{user.split('@')[0]}</p>
                  </div>
                  <button onClick={onLogout} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all">
                    <SafeIcon icon={FiLogOut} className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={onLogin} 
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-2.5 px-6 rounded-xl transition-all flex items-center space-x-2 shadow-[0_0_20px_rgba(34,211,238,0.3)] active:scale-95"
                >
                  <SafeIcon icon={FiUser} className="w-4 h-4" />
                  <span className="text-xs tracking-widest uppercase hidden sm:inline">Login</span>
                </button>
              )}

              <button 
                onClick={onAdminClick} 
                className="p-3 text-slate-500 hover:text-white hover:bg-slate-900 rounded-xl transition-all border border-transparent hover:border-slate-800"
              >
                <SafeIcon icon={FiSettings} className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header