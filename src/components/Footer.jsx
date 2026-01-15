import React from 'react'
import { FiZap, FiGithub, FiGlobe } from 'react-icons/fi'
import SafeIcon from '../common/SafeIcon'

const Footer = () => {
  return (
    <footer className="w-full py-12 border-t border-slate-800/60 bg-slate-950/40 mt-20">
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Branding */}
        <div className="flex items-center space-x-3 mb-6 opacity-80 hover:opacity-100 transition-all cursor-default">
           <SafeIcon icon={FiZap} className="w-6 h-6 text-cyan-400 filter drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
           <span className="text-xl font-black text-white tracking-widest uppercase">PREPSPIRE</span>
        </div>
        
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-8 text-center max-w-md leading-relaxed">
          The Premium English Mastery Terminal — Empowering learners worldwide with native-level proficiency.
        </p>

        <div className="flex items-center space-x-6 mb-8">
          <a href="#" className="p-2 text-slate-500 hover:text-cyan-400 transition-colors">
            <SafeIcon icon={FiGithub} className="w-5 h-5" />
          </a>
          <a href="#" className="p-2 text-slate-500 hover:text-cyan-400 transition-colors">
            <SafeIcon icon={FiGlobe} className="w-5 h-5" />
          </a>
        </div>

        <div className="h-px w-24 bg-slate-800 mb-8" />

        <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">
          © 2026 POWER ENGLISH EXPRESSIONS • ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  )
}

export default Footer