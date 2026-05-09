import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, translations } from '../translations';
import { ArrowRight, Loader2 } from 'lucide-react';

interface FocusPull2012Props {
  lang: Language;
  onComplete: () => void;
  onLogFeelings: () => void;
  onNeedToRest: () => void;
}

const PROPAGANDA_WORDS = [
  "OBEDIENCE", "STANDARD ANSWER", "UNIFORMITY", "絕對服從", "標準答案",
  "CONFORMITY", "SILENCE", "FOLLOW", "順從", "一致性",
  "ORDER", "PRE-WRITTEN", "SCRIPTS", "秩序", "劇本"
];

const ACCENT_WORDS = ["OBEDIENCE", "絕對服從", "標準答案", "UNIFORMITY"];

export default function FocusPull2012({ lang, onComplete, onLogFeelings, onNeedToRest }: FocusPull2012Props) {
  const [focusLevel, setFocusLevel] = useState(0);
  const [isAwakened, setIsAwakened] = useState(false);
  const T = (translations[lang] as any).focus;

  useEffect(() => {
    if (focusLevel >= 100) {
      setIsAwakened(true);
    }
  }, [focusLevel]);

  // Generate randomized positions for words once
  const words = React.useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => {
      const word = PROPAGANDA_WORDS[Math.floor(Math.random() * PROPAGANDA_WORDS.length)];
      const isAccent = ACCENT_WORDS.includes(word);
      return {
        id: i,
        text: word,
        top: `${Math.random() * 90}%`,
        left: `${Math.random() * 90}%`,
        fontSize: isAccent ? `${Math.random() * 2 + 1.5}rem` : `${Math.random() * 1 + 0.8}rem`,
        fontWeight: isAccent ? 900 : 400,
        opacity: Math.random() * 0.3 + 0.1,
        rotation: (Math.random() - 0.5) * 30,
        isAccent
      };
    });
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#050505] flex flex-col items-center justify-center touch-none">
      {/* Layer 1: The Truth (Background) */}
      <div 
        className="absolute inset-0 transition-all duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, #1a2533 0%, #0a0f1a 100%)',
          filter: `blur(${(100 - focusLevel) / 5}px)`,
          zIndex: 1
        }}
      >
        {/* Moody cinematic shot - Background texture */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://picsum.photos/seed/civic/1920/1080?blur=10')] bg-cover bg-center mix-blend-overlay" />
        
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-radial-at-c from-[#FFD700]/5 to-transparent opacity-60" />

        {/* Floating dust/noise */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      </div>

      {/* Layer 2: Propaganda (Foreground) */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none transition-all duration-300 px-10"
        style={{
          filter: `blur(${focusLevel / 8}px)`,
          opacity: (100 - focusLevel) / 100
        }}
      >
        {words.map(w => (
          <div
            key={w.id}
            className="absolute font-serif uppercase select-none whitespace-nowrap"
            style={{
              top: w.top,
              left: w.left,
              fontSize: w.fontSize,
              fontWeight: w.fontWeight,
              color: w.isAccent ? 'var(--accent)' : 'var(--paper)',
              opacity: w.opacity,
              transform: `rotate(${w.rotation}deg)`,
              textShadow: w.isAccent ? '0 0 20px rgba(255, 215, 0, 0.3)' : 'none'
            }}
          >
            {w.text}
          </div>
        ))}
      </div>

      {/* Layer 3: Controls (Slider) */}
      <AnimatePresence>
        {!isAwakened && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="absolute bottom-20 w-full max-w-xl px-10 z-30"
          >
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent)]/80">
                <span>[ BLURRED ]</span>
                <span className="flex items-center gap-3 animate-pulse">
                   {T.instruction}
                   <ArrowRight className="w-4 h-4" />
                </span>
                <span>[ FOCUSED ]</span>
              </div>
              <div className="relative group py-4">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={focusLevel}
                  onChange={(e) => setFocusLevel(parseInt(e.target.value))}
                  className="w-full h-[1px] bg-white/20 appearance-none cursor-pointer focus:outline-none transition-all"
                  style={{
                    WebkitAppearance: 'none',
                    background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${focusLevel}%, rgba(255,255,255,0.2) ${focusLevel}%, rgba(255,255,255,0.2) 100%)`
                  }}
                />
                <style dangerouslySetInnerHTML={{ __html: `
                  input[type=range]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    height: 14px;
                    width: 14px;
                    border-radius: 50%;
                    background: var(--accent);
                    cursor: pointer;
                    box-shadow: 0 0 20px var(--accent);
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                    border: 2px solid white;
                  }
                  input[type=range]::-webkit-slider-thumb:hover {
                    transform: scale(1.3);
                    box-shadow: 0 0 30px var(--accent);
                  }
                  input[type=range]:active::-webkit-slider-thumb {
                    transform: scale(1.5);
                  }
                `}} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 4: Narrative */}
      <AnimatePresence>
        {isAwakened && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-40 max-w-4xl px-10 text-center"
          >
            <div className="story-text-container">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="font-serif text-2xl md:text-3xl leading-relaxed text-white/90 drop-cap-text pb-12 text-center"
              >
                {T.body}
              </motion.p>
              
              <div className="flex flex-col items-center gap-6">
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2, duration: 0.8 }}
                  onClick={onComplete}
                  className="brutal-btn brutal-btn-secondary px-12 py-5 text-sm tracking-[0.3em] w-full max-w-sm"
                >
                  [ CONTINUE ]
                </motion.button>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2 }}
                  className="flex gap-4 w-full max-w-sm"
                >
                  <button 
                    onClick={onLogFeelings}
                    className="flex-1 brutal-btn py-2 px-4 text-[10px] tracking-widest bg-emerald-50 text-emerald-900 border-emerald-900 shadow-none border-2"
                  >
                    {translations[lang].trauma.logFeelings}
                  </button>
                  <button 
                    onClick={onNeedToRest}
                    className="flex-1 brutal-btn py-2 px-4 text-[10px] tracking-widest bg-indigo-50 text-indigo-900 border-indigo-900 shadow-none border-2"
                  >
                    {translations[lang].trauma.needToRest}
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic HUD details */}
      <div className="absolute top-10 right-10 flex flex-col items-end text-[8px] font-mono text-white/10 tracking-[0.2em] pointer-events-none uppercase">
        <div className="flex items-center gap-2">
          <span>Lens: 85mm Prime</span>
          <div className="w-1 h-1 bg-[var(--accent)]/50 rounded-full" />
        </div>
        <div>T-Stop: f/1.4</div>
        <div>System Awakening: {focusLevel}%</div>
      </div>
      
      <div className="absolute top-10 left-10 text-[8px] font-mono text-white/10 tracking-[0.2em] pointer-events-none uppercase flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-[1px] bg-[var(--accent)]/30" />
          <span>Archival Record: 2012</span>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-2 h-[1px] bg-[var(--accent)]/30" />
           <span>Subject: Civic Square Awakening</span>
        </div>
      </div>
    </div>
  );
}
