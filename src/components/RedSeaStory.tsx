import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { X, Activity, Heart, ShieldAlert } from 'lucide-react';
import { translations, Language } from '../translations';

interface RedSeaStoryProps {
  lang: Language;
  onClose: () => void;
  onLogFeelings: () => void;
  onNeedToRest: () => void;
}

// Umbrella Component for performance
const Umbrella = React.memo(({ x, y, ambulanceX, ambulanceY, containerWidth }: { x: number, y: number, ambulanceX: number, ambulanceY: number, containerWidth: number }) => {
  // Proximity logic: if ambulance has passed this Y, part the umbrella
  // Ambulance moves bottom to top, so passing means ambulanceY < y
  const isParted = ambulanceY < y + 100;
  const side = x < containerWidth / 2 ? -1 : 1;
  const offsetX = isParted ? side * 90 : 0;

  return (
    <motion.div
      initial={false}
      animate={{ x: x + offsetX, y: y }}
      transition={{ 
        type: "spring",
        damping: 35,
        stiffness: 80,
        mass: 1.5,
        delay: Math.random() * 0.2 // Subtle staggered feel like step-printing
      }}
      className="absolute w-5 h-5 md:w-6 md:h-6 opacity-80 pointer-events-none"
    >
      <div className="w-full h-full bg-[#111111] rounded-full border border-white/20 shadow-[inset_0_2px_4px_rgba(255,255,255,0.1)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white/40 rounded-full blur-[0.5px]" />
    </motion.div>
  );
});

export default function RedSeaStory({ lang, onClose, onLogFeelings, onNeedToRest }: RedSeaStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hasPassed, setHasPassed] = useState(false);
  const [ambulancePos, setAmbulancePos] = useState({ x: 0, y: 0 });
  
  const t = translations[lang].introRedSea;
  const n = translations[lang].nav;
  const audioRef = useRef<HTMLAudioElement>(null);
  const sirenRef = useRef<HTMLAudioElement>(null);

  // Set initial dimensions and ambulance position
  useEffect(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      setDimensions({ width, height });
      setAmbulancePos({ x: width / 2, y: height - 120 });
    }

    // Attempt to play ambient audio on mount
    // Interaction was already established to enter this view
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
      audioRef.current.play().catch(e => console.log("Audio autoplay blocked"));
    }
  }, []);

  // Play siren when dragging starts
  useEffect(() => {
    if (isDragging && sirenRef.current) {
      sirenRef.current.volume = 0.1;
      sirenRef.current.play().catch(e => console.log("Siren autoplay blocked"));
    }
  }, [isDragging]);

  // Generate umbrellas
  const umbrellas = useMemo(() => {
    if (dimensions.width === 0) return [];
    const items = [];
    const rows = Math.floor(dimensions.height / 35);
    const cols = Math.floor(dimensions.width / 35);
    
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Only place umbrellas where the road is
        const xBase = c * 35 + (Math.random() * 15);
        const yBase = r * 35 + (Math.random() * 15);
        
        // Slightly vary density
        if (Math.random() > 0.1) {
          items.push({ id: `${r}-${c}`, x: xBase, y: yBase });
        }
      }
    }
    return items;
  }, [dimensions]);

  const handleDrag = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!isDragging || hasPassed || !containerRef.current) return;

    let clientY: number;
    if ('touches' in e) {
      clientY = e.touches[0].clientY;
    } else {
      clientY = (e as MouseEvent).clientY;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const y = clientY - rect.top;
    
    // Constrain Y to travel upwards only
    const newY = Math.min(ambulancePos.y, Math.max(50, y));
    setAmbulancePos(prev => ({ ...prev, y: newY }));

    if (newY <= 80) {
      setHasPassed(true);
      setIsDragging(false);
    }
  };

  useEffect(() => {
    if (isDragging) {
      const onMove = (e: MouseEvent | TouchEvent) => handleDrag(e);
      const onEnd = () => setIsDragging(false);
      
      window.addEventListener('mousemove', onMove);
      window.addEventListener('touchmove', onMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchend', onEnd);
      
      return () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('mouseup', onEnd);
        window.removeEventListener('touchend', onEnd);
      };
    }
  }, [isDragging, ambulancePos, hasPassed]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[200] bg-[#050505] overflow-hidden flex flex-col font-sans select-none touch-none"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(20, 20, 30, 0.5) 0%, rgba(0, 0, 0, 1) 100%)`,
      }}
    >
      {/* Rain-slicked pavement texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
        style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/asphalt.png')` }} 
      />

      {/* Cinematic Blur Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div 
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#FFD700]/10 via-transparent to-transparent"
        />
      </div>

      {/* The Crowd */}
      <div className="absolute inset-0">
        {umbrellas.map(u => (
          <Umbrella 
            key={u.id} 
            x={u.x} 
            y={u.y} 
            ambulanceX={ambulancePos.x} 
            ambulanceY={ambulancePos.y}
            containerWidth={dimensions.width}
          />
        ))}
      </div>

      {/* The Road Markers (Subtle) */}
      <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full flex flex-col justify-around opacity-5 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="w-full h-12 bg-white" />
        ))}
      </div>

      {/* The Ambulance */}
      <motion.div
        onMouseDown={() => !hasPassed && setIsDragging(true)}
        onTouchStart={() => !hasPassed && setIsDragging(true)}
        style={{ 
          left: ambulancePos.x, 
          top: ambulancePos.y,
          x: '-50%',
          y: '-50%'
        }}
        className={`absolute z-30 cursor-grab active:cursor-grabbing transition-transform duration-500 ${isDragging ? 'scale-110' : 'scale-100'}`}
      >
        <div className="relative">
          {/* Rescue Pulse */}
          <motion.div 
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 bg-[#FFD700] rounded-full blur-xl"
          />
          
          <div className="relative bg-[#FFD700] p-3 rounded-md shadow-[0_0_40px_#FFD700] flex items-center justify-center border border-white/20">
            <Activity className="w-6 h-6 text-black" />
            
            {/* Flashing Lights */}
            <div className="absolute -top-1 left-2 w-2 h-1 bg-white blur-[1px] animate-pulse" />
            <div className="absolute -top-1 right-2 w-2 h-1 bg-[#FFD700] blur-[1px] animate-pulse" />
          </div>
        </div>
      </motion.div>

      {/* Narrative Progress UI */}
      <AnimatePresence>
        {!hasPassed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center pointer-events-none"
          >
            <div className="text-[#FFD700] text-[10px] font-bold uppercase tracking-[0.5em] mb-2 animate-pulse">
              [ {lang === 'en' ? 'DRAG UPWARDS TO CLEAR THE PATH' : '向上滑動以開闢前路'} ]
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success State Overlay */}
      <AnimatePresence>
        {hasPassed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-40 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="max-w-md space-y-8"
            >
              <div className="w-20 h-20 border-2 border-[#FFD700] mx-auto flex items-center justify-center rounded-full">
                <Heart className="w-10 h-10 text-[#FFD700] fill-[#FFD700]/20" />
              </div>
              <p className="font-serif text-2xl text-white/90 italic leading-relaxed">
                {t.success}
              </p>
              
              <div className="flex flex-col gap-4 mt-8">
                <button 
                  onClick={onClose}
                  className="brutal-btn py-4 px-12 text-xs tracking-[0.4em] bg-[#FFD700] text-black hover:bg-white transition-all shadow-[0_0_30px_rgba(255,215,0,0.3)]"
                >
                  {translations[lang].iteration.labels.return}
                </button>

                <div className="flex gap-4">
                  <button 
                    onClick={onLogFeelings}
                    className="flex-1 brutal-btn py-3 px-4 text-[10px] tracking-widest bg-emerald-50 text-emerald-900 border-emerald-900 shadow-none border-2"
                  >
                    {translations[lang].trauma.logFeelings}
                  </button>
                  <button 
                    onClick={onNeedToRest}
                    className="flex-1 brutal-btn py-3 px-4 text-[10px] tracking-widest bg-indigo-50 text-indigo-900 border-indigo-900 shadow-none border-2"
                  >
                    {translations[lang].trauma.needToRest}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={onClose}
        className="absolute top-10 left-10 brutal-btn brutal-btn-secondary py-2 px-4 text-xs z-[210] flex items-center gap-2 group"
      >
        <X className="w-4 h-4" />
        {n.return}
      </button>

      {/* Ambient Audio Elements */}
      <audio ref={audioRef} loop>
        <source src="https://assets.mixkit.co/active_storage/sfx/2432/2432-preview.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={sirenRef} loop>
        <source src="https://assets.mixkit.co/active_storage/sfx/1077/1077-preview.mp3" type="audio/mpeg" />
      </audio>

    </div>
  );
}
