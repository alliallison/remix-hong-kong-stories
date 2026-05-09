import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send } from 'lucide-react';

interface Word {
  id: string;
  text: string;
  weight: number;
  x: number;
  y: number;
  speed: number;
  isNew?: boolean;
}

const SEED_WORDS: Word[] = [
  { id: '1', text: "Peace", weight: 15, x: 48, y: 46, speed: 0.01 },
  { id: '2', text: "Resilience", weight: 12, x: 47, y: 32, speed: 0.015 },
  { id: '3', text: "A new day", weight: 13, x: 50, y: 64, speed: 0.012 },
  { id: '4', text: "Family", weight: 4, x: 30, y: 56, speed: 0.02 },
  { id: '5', text: "Kindness", weight: 3, x: 72, y: 55, speed: 0.025 },
  { id: '6', text: "Hope", weight: 5, x: 70, y: 34, speed: 0.02 },
  { id: '7', text: "Strength", weight: 2, x: 28, y: 40, speed: 0.03 },
  { id: '8', text: "Community", weight: 4, x: 78, y: 65, speed: 0.022 },
  { id: '9', text: "Love", weight: 4, x: 30, y: 28, speed: 0.028 },
  { id: '10', text: "Gratitude", weight: 3, x: 75, y: 45, speed: 0.03 },
  { id: '11', text: "Healing", weight: 3, x: 25, y: 68, speed: 0.024 },
  { id: '12', text: "Together", weight: 2, x: 80, y: 26, speed: 0.035 },
  { id: '13', text: "Support", weight: 2, x: 55, y: 20, speed: 0.03 },
  { id: '14', text: "Empathy", weight: 3, x: 40, y: 76, speed: 0.026 },
  { id: '15', text: "Growth", weight: 4, x: 65, y: 75, speed: 0.02 },
];

export function TheHorizon({ onClose, playSound }: { onClose: () => void; playSound: (url: string) => void; key?: string }) {
  const [words, setWords] = useState<Word[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [tooltip, setTooltip] = useState<{ id: string; weight: number; x: number; y: number } | null>(null);
  const [hasSubmittedRecently, setHasSubmittedRecently] = useState(false);

  useEffect(() => {
    // Initial distribution using seed positions to form a dense typographic cluster
    setWords(SEED_WORDS.map(w => ({
      ...w,
      x: w.x,
      y: w.y,
    })));

    // Check cooldown on mount
    const lastSubmit = localStorage.getItem('hk_stories_gratitude_timestamp');
    if (lastSubmit && Date.now() - parseInt(lastSubmit) < 60 * 60 * 1000) {
      setHasSubmittedRecently(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    if (text.length > 25) return;

    const now = Date.now();
    const newWord: Word = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      weight: 3, // slightly heavier so their own word stands out a bit
      x: 45 + Math.random() * 10, // Start near horizontal center
      y: 40 + Math.random() * 20, // Start around the middle
      speed: Math.random() * 0.03 + 0.01,
      isNew: true
    };

    setWords(prev => [...prev, newWord]);
    setInputValue('');
    localStorage.setItem('hk_stories_gratitude_timestamp', now.toString());
    setHasSubmittedRecently(true);
    playSound('https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3');
  };

  // Animation logic: update x, y positions slightly for a "drift" effect
  useEffect(() => {
    const interval = setInterval(() => {
      setWords(prev => prev.map(w => ({
        ...w,
        // Gentle horizontal drift back and forth instead of looping
        x: w.x + (Math.sin(Date.now() / 5000 + parseInt(w.id, 36)) * 0.02),
        y: w.y + (Math.cos(Date.now() / 3000 + parseInt(w.id, 36)) * 0.03) // Sine bobbing
      })));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 overflow-hidden flex flex-col font-sans"
      style={{
        background: 'linear-gradient(180deg, #FDFCF0 0%, #E6E9EB 50%, #D8E2DC 100%)'
      }}
    >
      {/* Animated Sky/Water Overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(circle_at_50%_120%,#FFD7BA,transparent_50%)]" />

      {/* Navigation */}
      <div className="relative z-10 p-4 flex justify-between items-center">
        <button 
          onClick={() => {
            playSound('https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3');
            onClose();
          }}
          className="flex items-center gap-2 text-[#4A4E69] text-[10px] font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>[ 返回 / RETURN ]</span>
        </button>
      </div>

      {/* Main Word Cloud Space */}
      <div className="flex-1 relative">
        <AnimatePresence>
          {words.map((word) => {
            const isHeavy = word.weight >= 8;
            const finalColor = isHeavy ? '#0A0A0A' : '#CBD5E1';
            const finalOpacity = isHeavy ? 1 : 0.7;
            const fontWeight = isHeavy ? 900 : 700;
            const fontSize = isHeavy ? `clamp(24px, 5vw + ${(word.weight - 8) * 2}px, 64px)` : `clamp(14px, 3vw + ${word.weight}px, 32px)`;
            
            return (
              <motion.div
                key={word.id}
                initial={word.isNew ? { top: '100%', opacity: 0, scale: 0.5, x: '-50%', y: '-50%' } : { opacity: 0, x: '-50%', y: '-50%' }}
                animate={{ 
                  left: `${word.x}%`, 
                  top: `${word.y}%`, 
                  x: '-50%',
                  y: '-50%',
                  opacity: word.isNew ? [0, 1, finalOpacity] : finalOpacity,
                  scale: 1,
                  color: word.isNew ? ['#FFD166', '#FFD166', finalColor] : finalColor
                }}
                transition={word.isNew ? { 
                  left: { duration: 8, ease: "easeOut" },
                  top: { duration: 8, ease: "easeOut" },
                  color: { duration: 8, times: [0, 0.5, 1] },
                  opacity: { duration: 4 }
                } : { duration: 0.5 }}
                className="absolute cursor-pointer select-none whitespace-nowrap tracking-tighter"
                style={{
                  fontSize,
                  fontWeight,
                  textShadow: isHeavy ? 'none' : '0 1px 2px rgba(0,0,0,0.05)',
                }}
                whileHover={{ scale: 1.05, opacity: 1, color: '#FFD166' }}
                onClick={(e) => {
                  const rect = (e.target as HTMLElement).getBoundingClientRect();
                  setTooltip({ id: word.id, weight: word.weight, x: rect.left + rect.width / 2, y: rect.top - 10 });
                  playSound('https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3');
                  setTimeout(() => setTooltip(null), 2000);
                }}
              >
                {word.text}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] text-[#4A4E69] shadow-lg pointer-events-none z-[400]"
            style={{ left: tooltip.x, top: tooltip.y, transform: 'translateX(-50%)' }}
          >
            {tooltip.weight} others felt this too.
          </motion.div>
        )}
      </div>

      {/* Submission Input */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-4 md:pb-8 pt-4 flex flex-col items-center min-h-[80px] justify-center bg-gradient-to-t from-white/80 to-transparent">
        <AnimatePresence mode="wait">
          {hasSubmittedRecently ? (
            <motion.div 
              key="cooldown"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="text-[#4A4E69] text-xs italic opacity-80 px-4 text-center max-w-[80vw]"
            >
              Your gratitude is already floating with the others. Come back tomorrow.
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="relative w-full max-w-sm px-4"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="What are you thankful for today? / 今天你对什么感到感恩？"
                maxLength={25}
                className="w-full bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 pr-10 text-[#4A4E69] text-xs placeholder:text-[#4A4E69]/50 focus:ring-1 focus:ring-white/50 outline-none transition-all shadow-sm"
              />
              <button 
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 text-[#4A4E69] hover:opacity-70 transition-opacity"
              >
                <Send className="w-4 h-4" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
