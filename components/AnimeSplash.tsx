
import React from 'react';
import { motion } from 'framer-motion';

interface AnimeSplashProps {
  onFinish: () => void;
}

const AnimeSplash: React.FC<AnimeSplashProps> = ({ onFinish }) => {
  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-emerald-400 flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Anime speed lines background effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="absolute bg-white h-[2px] w-[200%]"
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: '-50%',
              transform: `rotate(${Math.random() * 10 - 5}deg)`,
              animation: `speedline ${0.2 + Math.random() * 0.3}s linear infinite`
            }}
          />
        ))}
      </div>

      <div className="relative text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1.1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="mb-4"
        >
          <span className="text-8xl filter drop-shadow-[0_5px_0_rgba(0,0,0,0.2)]">🧪✨</span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-black text-white italic tracking-tighter drop-shadow-[4px_4px_0_#064e3b]"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          CHEM-QUEST!
        </motion.h1>
        
        <motion.p 
          className="text-emerald-900 font-black text-xl mt-4 bg-white px-4 py-1 rounded-full inline-block uppercase tracking-widest shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Lets Science! 科学の力!
        </motion.p>
      </div>

      <motion.button
        onClick={onFinish}
        className="mt-12 bg-white text-emerald-600 font-black px-12 py-5 rounded-2xl text-2xl shadow-[0_8px_0_#d1fae5] active:translate-y-[4px] active:shadow-[0_4px_0_#d1fae5] transition-all hover:scale-110"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        START ADVENTURE!
      </motion.button>

      <style>{`
        @keyframes speedline {
          0% { transform: translateX(-10%); }
          100% { transform: translateX(10%); }
        }
      `}</style>
    </motion.div>
  );
};

export default AnimeSplash;
