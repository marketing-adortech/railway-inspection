
import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative h-screen w-full bg-slate-900 text-white overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background with Railway Theme */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/90 to-slate-900"></div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto text-center">
        <div className="mb-6 inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 rounded-full px-4 py-1.5 text-sm font-medium text-sky-400 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
          </span>
          Ador Tech Inspection Finder
        </div>

        <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
          Find the Perfect <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
            Inspection Solution
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Navigate our comprehensive catalog of railway inspection technology. 
          Answer a few simple questions to identify the equipment that matches your specific needs.
        </p>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center gap-3 bg-sky-600 hover:bg-sky-500 text-white text-lg font-bold py-4 px-10 rounded-full shadow-[0_0_40px_rgba(14,165,233,0.3)] transition-all duration-300"
        >
          Start Guided Search
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Footer Logo */}
      <div className="absolute bottom-8 text-center opacity-50">
        <div className="font-bold text-xl tracking-tighter mb-1">ADOR Tech</div>
        <div className="text-xs uppercase tracking-[0.3em] font-light">Rest Assured</div>
      </div>
    </div>
  );
};

export default Hero;
