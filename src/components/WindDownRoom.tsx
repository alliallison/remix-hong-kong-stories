import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Minus, Plus } from 'lucide-react';
import { translations, Language } from '../translations';

interface WindDownRoomProps {
  lang: Language;
  onClose: () => void;
}

type ThemeKey = 'breathe' | 'sea' | 'country' | 'city';

export default function WindDownRoom({ lang, onClose }: WindDownRoomProps) {
  const [isActive, setIsActive] = useState(false);
  const [duration, setDuration] = useState(600); // 10 minutes default
  const [timeLeft, setTimeLeft] = useState(0);
  const [theme, setTheme] = useState<ThemeKey>('breathe');
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const T = translations[lang].trauma;
  const G = T.gatekeeper;

  const themes: ThemeKey[] = ['breathe', 'sea', 'country', 'city'];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      // Fade out audio and close
      if (audioRef.current) {
        audioRef.current.pause();
      }
      onClose();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onClose]);

  useEffect(() => {
    if (audioRef.current) {
      if (isActive) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [isActive, theme]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const adjustTime = (amount: number) => {
    setDuration(prev => {
      const next = prev + amount;
      return Math.min(Math.max(next, 300), 3600); // 5 min to 60 min
    });
  };

  const getAudioSrc = (t: ThemeKey) => {
    switch (t) {
      case 'breathe': return 'https://www.soundjay.com/nature/rain-01.mp3'; 
      case 'sea': return '/assets-audio-sea.mp3';
      case 'country': return '/assets-audio-country.mp3';
      case 'city': return '/assets-audio-city.mp3';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-[var(--ink)] flex flex-col items-center justify-center overflow-hidden h-[100dvh] w-[100dvw] touch-none"
    >
      <audio ref={audioRef} loop src={getAudioSrc(theme)} />

      <AnimatePresence mode="wait">
        {!isActive ? (
          <motion.div 
            key="setup"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-md p-8 bg-[#F2F2F2] border-4 border-[#1A1A1A] shadow-[12px_12px_0px_#1A1A1A] relative mx-4"
          >
            <button 
              onClick={onClose}
              aria-label="Close Wind Down Room"
              className="absolute -top-4 -right-4 md:-top-6 md:-right-6 bg-[#1A1A1A] text-white p-2 border-4 border-white hover:bg-[#FFD700] hover:text-black transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center z-10"
            >
              <X className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            <h2 className="text-lg md:text-xl font-black uppercase tracking-[0.3em] mb-8 text-center">
              {G.setupTitle}
            </h2>

            {/* Theme Selector */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {themes.map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`border-4 border-black p-3 text-[10px] font-bold tracking-widest transition-all ${theme === t ? 'bg-[#FFD700] translate-x-[4px] translate-y-[4px] shadow-none' : 'bg-white shadow-[4px_4px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_black]'}`}
                >
                  {G.themes[t]}
                </button>
              ))}
            </div>

            {/* Time Adjuster */}
            <div className="flex flex-col items-center gap-3 mb-10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-black/50">
                {G.timeLabel}
              </span>
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => adjustTime(-300)}
                  className="w-10 h-10 flex items-center justify-center border-4 border-black bg-white hover:bg-black hover:text-white transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-4xl font-mono font-black tracking-tighter">
                  {formatTime(duration)}
                </span>
                <button 
                  onClick={() => adjustTime(300)}
                  className="w-10 h-10 flex items-center justify-center border-4 border-black bg-white hover:bg-black hover:text-white transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button 
              onClick={() => {
                setTimeLeft(duration);
                setIsActive(true);
              }}
              className="w-full brutal-btn bg-[#FFD700] text-black py-4 text-sm shadow-[6px_6px_0px_black] hover:shadow-none translate-y-[-4px]"
            >
              {G.initiateBtn}
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="gatekeeper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            {/* Visual Themes */}
            <div className="absolute inset-0 z-0">
              {theme === 'breathe' && (
                <div className="w-full h-full bg-black flex items-center justify-center">
                  <motion.div 
                    animate={{
                      scale: [1, 1.8, 1.8, 1, 1],
                      opacity: [0.2, 0.6, 0.6, 0.2, 0.2]
                    }}
                    transition={{
                      duration: 16,
                      repeat: Infinity,
                      ease: "easeInOut",
                      times: [0, 0.25, 0.5, 0.75, 1]
                    }}
                    className="w-48 h-48 md:w-64 md:h-64 rounded-full border border-[#FFD700] shadow-[0_0_100px_rgba(255,215,0,0.2)]"
                  />
                  <div className="absolute font-serif italic text-white/5 opacity-50 text-6xl tracking-[0.5em] pointer-events-none uppercase">
                    Breathe
                  </div>
                </div>
              )}

              {theme === 'sea' && (
                <div className="w-full h-full relative">
                   <div 
                    className="absolute inset-0 bg-cover bg-center saturate-150 contrast-125 brightness-[0.25] grayscale-[0.6]" 
                    style={{ backgroundImage: `url('/assets-victoria-harbour-bg.jpg')` }}
                   />
                   <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
                   <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-overlay animate-pulse" 
                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
                </div>
              )}

              {theme === 'country' && (
                <div className="w-full h-full bg-[#0a1a0a] flex items-center justify-center overflow-hidden">
                  <motion.div 
                    animate={{ x: [-20, 20, -20], rotate: [-1, 1, -1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="w-full h-full flex items-center justify-center opacity-40 blur-[40px]"
                  >
                     <div className="w-[120%] h-[120%] bg-gradient-to-t from-black via-[#051505] to-[#0a2a0a]" />
                  </motion.div>
                   <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-soft-light" 
                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
                </div>
              )}

              {theme === 'city' && (
                <div className="w-full h-full bg-[#0D0D0D] flex items-center justify-center overflow-hidden">
                   <div className="w-full h-full flex flex-wrap gap-32 p-32 justify-center content-center opacity-40">
                     {[...Array(8)].map((_, i) => (
                       <motion.div 
                        key={i}
                        animate={{ 
                          opacity: [0.1, 0.3, 0.1],
                          scale: [1, 1.4, 1],
                          y: [0, -80 * (i % 2 === 0 ? 1 : -1), 0]
                        }}
                        transition={{ duration: 15 + i * 3, repeat: Infinity, ease: "linear" }}
                        className={`w-48 h-48 rounded-full blur-[100px] ${i % 3 === 0 ? 'bg-red-900' : i % 3 === 1 ? 'bg-blue-900' : 'bg-yellow-900'}`}
                       />
                     ))}
                   </div>
                   <div className="absolute inset-0 bg-black/60 backdrop-blur-[120px]" />
                </div>
              )}
            </div>

            {/* HUD */}
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              whileHover={{ opacity: 0.9 }}
              onClick={() => setIsActive(false)}
              className="absolute top-10 right-10 text-white font-mono tracking-[0.5em] text-[10px] z-10 border border-white/20 px-4 py-2"
            >
              {G.stopBtn}
            </motion.button>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/10 font-mono text-2xl tracking-[0.5em] font-light z-10">
              {formatTime(timeLeft)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
