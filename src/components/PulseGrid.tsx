import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';
import { translations, Language } from '../translations';

interface PulseGridProps {
  lang: Language;
  onClose: () => void;
}

type QuadrantKey = 'highUnpleasant' | 'highPleasant' | 'lowUnpleasant' | 'lowPleasant';

export default function PulseGrid({ lang, onClose }: PulseGridProps) {
  const [activeQuadrant, setActiveQuadrant] = useState<QuadrantKey | null>(null);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [isPrivate, setIsPrivate] = useState(true);
  
  const T = translations[lang].trauma;
  const Q = T.quadrants;

  const handleSelectEmotion = (emotion: string) => {
    setSelectedEmotion(emotion);
    // Save to localStorage
    const history = JSON.parse(localStorage.getItem('hk_stories_emotions') || '[]');
    history.push({
      emotion,
      timestamp: new Date().toISOString(),
      isPrivate
    });
    localStorage.setItem('hk_stories_emotions', JSON.stringify(history));
    
    // Brief delay before closing or showing success?
    // Let's just keep it selected for a moment.
  };

  const getQuadrantStyles = (key: QuadrantKey) => {
    switch (key) {
      case 'highUnpleasant': return 'bg-red-950/40 hover:bg-[#8c3b3b] border-red-500/30';
      case 'highPleasant': return 'bg-[#FFD700]/20 hover:bg-[#FFD700] border-[#FFD700]/30';
      case 'lowUnpleasant': return 'bg-blue-900/40 hover:bg-blue-700 border-blue-500/30';
      case 'lowPleasant': return 'bg-stone-700/40 hover:bg-stone-500 border-stone-400/30';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-6 h-[100dvh] w-[100dvw] touch-none overflow-hidden"
    >
      <div className="absolute top-4 left-4 md:top-8 md:left-8 flex flex-col gap-2">
        <h2 className="text-[#FFD700] font-black uppercase tracking-[0.5em] text-sm md:text-xl lg:text-2xl break-words max-w-[70vw]">
          {T.emotionLogTitle}
        </h2>
        <div className="h-1 w-16 md:w-24 bg-[#FFD700]/30" />
      </div>

      <button 
        onClick={onClose}
        aria-label="Close Emotion Log"
        className="absolute top-4 right-4 md:top-8 md:right-8 text-white/50 hover:text-[#FFD700] transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
      >
        <X className="w-8 h-8 md:w-10 md:h-10" />
      </button>

      <div className="w-full max-w-4xl h-[75dvh] sm:aspect-video relative mt-16 md:mt-0">
        <AnimatePresence mode="wait">
          {!activeQuadrant ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 grid-rows-4 sm:grid-rows-2 h-full gap-2 md:gap-4"
            >
              {(Object.keys(Q) as QuadrantKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveQuadrant(key)}
                  className={`relative p-8 border-2 transition-all duration-300 flex flex-col items-center justify-center text-center group ${getQuadrantStyles(key)}`}
                >
                  <span className="text-white/40 group-hover:text-white uppercase font-bold tracking-widest text-[10px] md:text-sm mb-2">
                    {Q[key].label}
                  </span>
                  <span className="text-white font-serif italic text-lg md:text-3xl opacity-0 group-hover:opacity-100 transition-opacity">
                    {Q[key].words[0]}...
                  </span>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="emotion-selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full flex flex-col items-center justify-center"
            >
              <button 
                onClick={() => setActiveQuadrant(null)}
                className="mb-8 text-[#FFD700] uppercase font-bold tracking-widest text-xs border border-[#FFD700]/30 px-4 py-2 hover:bg-[#FFD700]/10 transition-colors"
              >
                ← {translations[lang].nav.back}
              </button>
              
              <h3 className="text-white text-2xl md:text-4xl font-serif italic mb-12">
                {Q[activeQuadrant].label}
              </h3>

              <div className="flex flex-wrap justify-center gap-4 max-w-2xl">
                {Q[activeQuadrant].words.map((word) => (
                  <button
                    key={word}
                    onClick={() => handleSelectEmotion(word)}
                    className={`px-8 py-4 border-2 transition-all duration-300 font-bold uppercase tracking-widest text-xs md:text-sm
                      ${selectedEmotion === word 
                        ? 'bg-white text-black border-white' 
                        : 'border-white/20 text-white/60 hover:border-white hover:text-white'}`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-20 flex flex-col items-center gap-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsPrivate(true)}
            className={`text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all ${isPrivate ? 'text-[#FFD700]' : 'text-white/20'}`}
          >
            {T.keepPrivate}
          </button>
          <div 
            onClick={() => setIsPrivate(!isPrivate)}
            className="w-16 h-8 border-2 border-white/20 relative cursor-pointer"
          >
            <motion.div 
              animate={{ x: isPrivate ? 0 : 32 }}
              className={`absolute top-0 bottom-0 w-8 bg-[#FFD700] border-2 border-black`}
            />
          </div>
          <button 
            onClick={() => setIsPrivate(false)}
            className={`text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all ${!isPrivate ? 'text-[#FFD700]' : 'text-white/20'}`}
          >
            {T.addToCollective}
          </button>
        </div>

        {selectedEmotion && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onClose}
            className="brutal-btn min-w-[200px] flex items-center justify-center gap-3"
          >
            {T.close}
            <Check className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
