import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, translations } from '../translations';
import { Ship, X, Cloud } from 'lucide-react';

interface Umbrella2014Props {
  lang: Language;
  onClose: () => void;
  onLogFeelings: () => void;
  onNeedToRest: () => void;
}

export default function Umbrella2014({ lang, onClose, onLogFeelings, onNeedToRest }: Umbrella2014Props) {
  const [openProgress, setOpenProgress] = useState(0);
  const [isDeployed, setIsDeployed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const startY = useRef(0);
  const currentProgress = useRef(0);
  const T = translations[lang].umbrella;

  const handleStart = (y: number) => {
    if (isDeployed) return;
    setIsDragging(true);
    startY.current = y;
    currentProgress.current = openProgress;
  };

  const handleMove = (y: number) => {
    if (!isDragging || isDeployed) return;
    const deltaY = startY.current - y; // upward is positive
    // Mapping 200px drag to 100% progress
    const nextProgress = Math.max(0, Math.min(100, currentProgress.current + (deltaY / 200) * 100));
    setOpenProgress(nextProgress);
    
    if (nextProgress >= 100) {
      setIsDeployed(true);
      setIsDragging(false);
    }
  };

  const handleEnd = () => {
    if (isDeployed) return;
    setIsDragging(false);
    if (openProgress < 100) {
      setOpenProgress(0);
    }
  };

  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent) => handleMove(e.clientY);
    const handleGlobalUp = () => handleEnd();

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMove);
      window.addEventListener('mouseup', handleGlobalUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
      window.removeEventListener('mouseup', handleGlobalUp);
    };
  }, [isDragging, openProgress]);

  // Secondary umbrellas positions (shuffled grid-like placement)
  const secondaryUmbrellas = React.useMemo(() => 
    Array.from({ length: 42 }).map((_, i) => ({
      id: i,
      left: `${(i % 7) * 14 + (Math.random() * 8)}%`,
      top: `${Math.floor(i / 7) * 16 + (Math.random() * 8)}%`,
      delay: i * 0.03 + Math.random() * 0.2,
      scale: 0.5 + Math.random() * 0.5,
      rotation: (Math.random() - 0.5) * 30
    })),
  []);

  const YellowUmbrella = ({ className, progress = 100 }: { className?: string, progress?: number }) => {
    // Dynamic path values based on progress
    const radius = progress * 0.45; // Max 45
    const height = progress * 0.6; // Max 60
    const tipY = 80 - height;
    
    return (
      <svg viewBox="0 0 100 100" className={className} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
        {/* Shadow */}
        <ellipse cx="50" cy="85" rx={radius * 0.8} ry={radius * 0.2} fill="black" opacity="0.1" />
        
        {/* Handle */}
        <motion.path 
          d="M50 80 L50 92 C50 95 46 95 46 92" 
          stroke="#FFD700" 
          strokeWidth="2.5" 
          fill="none" 
          strokeLinecap="round"
        />
        
        {/* Canopy */}
        <motion.path 
          d={`M${50 - radius} ${80 - height * 0.2} Q50 ${tipY - (height * 0.2)} ${50 + radius} ${80 - height * 0.2} Q50 ${80} ${50 - radius} ${80 - height * 0.2}`}
          fill="#FFD700"
          animate={{
            d: progress < 5 
              ? `M50 80 L50 80 Q50 80 50 80 Z`
              : `M${50 - radius} 75 Q50 ${tipY} ${50 + radius} 75 L50 80 Z`
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 120 }}
        />
        
        {/* Ribs detail */}
        {progress > 50 && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.3 }}>
            <line x1="50" y1={tipY} x2={50 - radius} y2="75" stroke="black" strokeWidth="0.5" />
            <line x1="50" y1={tipY} x2={50 + radius} y2="75" stroke="black" strokeWidth="0.5" />
            <line x1="50" y1={tipY} x2="50" y2="75" stroke="black" strokeWidth="0.5" />
          </motion.g>
        )}
      </svg>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[500] bg-[#050505] overflow-hidden select-none touch-none"
      onTouchMove={(e) => handleMove(e.touches[0].clientY)}
      onTouchEnd={handleEnd}
    >
      {/* Layer 1: Background (Cinematic Atmosphere) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#0A0A0A]">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale contrast-125 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
          {/* Street Lights Blur */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#FFD700]/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />
        </div>
      </div>

      {/* Layer 2: The Gas (Exits up on deploy) */}
      <AnimatePresence>
        {!isDeployed && (
          <motion.div 
            exit={{ y: '-100%', opacity: 0, scale: 1.1 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 z-40 pointer-events-none overflow-hidden"
          >
            {/* Base Fog */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
            
            {/* Floating Smoke Clouds */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 100 + '%', 
                  y: Math.random() * 100 + '%',
                  scale: 1 + Math.random() * 2,
                  opacity: 0.2 + Math.random() * 0.4
                }}
                animate={{
                  x: ['-5%', '5%', '-5%'],
                  y: ['-5%', '5%', '-5%'],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 10 + Math.random() * 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-96 h-96 bg-white blur-[100px] rounded-full"
              />
            ))}
            
            {/* Moving particles */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-20" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 3: Secondary Umbrellas (Pops on deploy) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {secondaryUmbrellas.map((u) => (
          <motion.div
            key={u.id}
            initial={{ scale: 0, opacity: 0, rotate: u.rotation }}
            animate={isDeployed ? { scale: u.scale, opacity: 0.7 } : {}}
            transition={{ 
              type: 'spring', 
              damping: 15, 
              stiffness: 150, 
              delay: u.delay 
            }}
            className="absolute"
            style={{ left: u.left, top: u.top }}
          >
            <YellowUmbrella className="w-16 h-16 md:w-24 md:h-24" progress={100} />
          </motion.div>
        ))}
      </div>

      {/* Layer 4: Primary Umbrella & Controls */}
      <div className="absolute inset-0 z-50 flex flex-col items-center justify-end pb-32">
        <motion.div 
          onMouseDown={(e) => handleStart(e.clientY)}
          className={`relative z-10 ${isDeployed ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing pointer-events-auto'}`}
          style={{ width: '280px', height: '280px' }}
        >
          {/* Instructions */}
          {!isDeployed && (
            <motion.div 
              animate={{ y: [0, -15, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
            >
              <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-white bg-black/60 px-5 py-2.5 rounded-full border border-white/10 whitespace-nowrap uppercase backdrop-blur-md shadow-2xl">
                {T.instruction}
              </span>
              <div className="w-px h-12 bg-gradient-to-b from-white to-transparent opacity-50" />
            </motion.div>
          )}

          <div className="relative w-full h-full flex items-center justify-center">
            <YellowUmbrella 
              className="w-full h-full drop-shadow-[0_0_30px_rgba(255,215,0,0.6)]" 
              progress={openProgress} 
            />
          </div>
        </motion.div>
      </div>

      {/* Layer 5: Narrative */}
      <AnimatePresence>
        {isDeployed && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-60 flex items-center justify-center p-6 bg-black/20"
          >
            <div className="max-w-xl bg-black/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 shadow-2xl relative">
              {/* Decorative brackets */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#FFD700]/50" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#FFD700]/50" />
              
              <div className="mb-8 flex items-center gap-4">
                <div className="w-10 h-px bg-[#FFD700]" />
                <span className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-[#FFD700] uppercase">28.09.2014</span>
              </div>
              
              <p className="font-serif italic text-base md:text-xl leading-relaxed text-white/90 mb-10">
                {T.body}
              </p>
              
              <div className="flex flex-col gap-4">
                <button 
                  onClick={onClose}
                  className="brutal-btn bg-white hover:bg-[#FFD700] text-black text-[10px] tracking-[0.3em] font-bold uppercase transition-all px-8 py-3 shadow-[4px_4px_0px_#FFD700] hover:shadow-none w-full"
                >
                  {translations[lang].iteration.labels.return}
                </button>

                <div className="flex gap-4">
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
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Close Button (Faded) */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-[600] p-3 text-white/40 hover:text-white transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Cinematic HUD details */}
      <div className="absolute bottom-8 left-8 z-[100] flex flex-col gap-1 text-[8px] font-mono text-white/20 tracking-[0.2em] pointer-events-none uppercase">
        <div>STATUS: {isDeployed ? 'PROTECTED' : 'SCANNING...'}</div>
        <div>VECTOR: {openProgress.toFixed(0)}% DEPLOYED</div>
        <div>GRID: Harcourt_01</div>
      </div>
    </motion.div>
  );
}
