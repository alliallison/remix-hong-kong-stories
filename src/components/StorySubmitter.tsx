import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, translations } from '../translations';
import { Ship } from 'lucide-react';

interface StorySubmitterProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  playSound: (url: string) => void;
}

export default function StorySubmitter({ isOpen, onClose, lang, playSound }: StorySubmitterProps) {
  const [storyText, setStoryText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [sliderProgress, setSliderProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  
  const t = (translations[lang] as any).submit;

  const SOUND_EFFECTS = {
    CLICK: "https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3",
    SPLASH: "https://assets.mixkit.co/sfx/preview/mixkit-small-water-splash-1294.mp3"
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    playSound(SOUND_EFFECTS.SPLASH);

    // Simulate submission animation
    setTimeout(() => {
      setStoryText('');
      setSliderProgress(0);
      setShowSuccess(true);
      // Wait another 3 seconds for success message then reset/close
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccess(false);
        onClose();
      }, 4000);
    }, 2000);
  };

  // Dragging logic
  const handleMove = (clientX: number) => {
    if (!isDragging || isSubmitting || !sliderTrackRef.current) return;
    
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const progress = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderProgress(progress);

    if (progress >= 100) {
      setIsDragging(false);
      handleSubmit();
    }
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
    const onEnd = () => {
      if (isDragging && sliderProgress < 100) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchend', onEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  // Snap back logic
  useEffect(() => {
    if (!isDragging && sliderProgress > 0 && sliderProgress < 100) {
      const timer = setInterval(() => {
        setSliderProgress(prev => Math.max(0, prev - 5));
      }, 20);
      return () => clearInterval(timer);
    }
  }, [isDragging, sliderProgress]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-6 md:p-12 overflow-hidden bg-[#0A0F19]/80 backdrop-blur-[15px] select-none"
        >
          <div className="w-full max-w-4xl h-full flex flex-col items-center justify-center relative">
            
            {/* Header */}
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <h1 className="font-serif italic text-4xl md:text-6xl text-white/90 mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                {t.title}
              </h1>
              <p className="font-serif text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed italic">
                {t.prompt}
              </p>
            </motion.div>

            {/* Input Area */}
            <div className="flex-1 w-full relative mb-12 flex flex-col items-center justify-center">
              <AnimatePresence>
                {!showSuccess ? (
                  <motion.textarea
                    key="textarea"
                    value={storyText}
                    onChange={(e) => setStoryText(e.target.value)}
                    placeholder={t.placeholder}
                    disabled={isSubmitting}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: isSubmitting ? 0 : 1,
                      y: isSubmitting ? 150 : 0,
                      filter: isSubmitting ? 'blur(20px)' : 'blur(0px)'
                    }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="w-full h-full bg-transparent border-none text-white/90 text-xl md:text-3xl font-serif text-center leading-relaxed focus:ring-0 resize-none placeholder:text-white/20 custom-scrollbar drop-shadow-[0_0_10px_rgba(255,215,0,0.2)]"
                    autoFocus
                  />
                ) : (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.8, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    className="bg-[#F2F2F2] border-4 border-[#1A1A1A] p-8 md:p-12 shadow-[12px_12px_0px_#FFD700] max-w-md text-center flex flex-col items-center gap-6"
                  >
                    <div className="w-16 h-16 border-4 border-[#1A1A1A] flex items-center justify-center bg-[#FFD700]">
                      <Ship className="w-8 h-8 text-[#1A1A1A]" />
                    </div>
                    <div>
                      <h2 className="font-serif italic text-3xl text-[#1A1A1A] mb-4">{t.successTitle}</h2>
                      <p className="font-sans text-sm font-medium tracking-wide text-[#1A1A1A]/80 leading-relaxed capitalize-first">
                        {t.successMessage}
                      </p>
                    </div>
                    <button 
                      onClick={() => { playSound(SOUND_EFFECTS.CLICK); setShowSuccess(false); setIsSubmitting(false); onClose(); }}
                      className="brutal-btn w-full text-xs py-3 mt-4"
                    >
                      {translations[lang].archival.enterBtn}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer / Drag Slider */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ 
                y: isSubmitting ? 100 : 0, 
                opacity: isSubmitting ? 0 : 1 
              }}
              transition={{ delay: 0.4, duration: isSubmitting ? 1 : 0.5 }}
              className="w-full max-w-md flex flex-col items-center gap-10"
            >
              {/* Custom Slider */}
              <div className="w-full space-y-4">
                <div className="text-center text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">
                  {t.sliderInstruction}
                </div>
                <div 
                  ref={sliderTrackRef}
                  className="relative w-full h-[1px] bg-white/20"
                >
                  {/* Glowing Progress Line */}
                  <div 
                    className="absolute top-0 left-0 h-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]" 
                    style={{ width: `${sliderProgress}%` }}
                  />
                  
                  {/* Thumb (Paper Boat) */}
                  <motion.div
                    onMouseDown={() => !isSubmitting && storyText.trim() && setIsDragging(true)}
                    onTouchStart={() => !isSubmitting && storyText.trim() && setIsDragging(true)}
                    className={`absolute top-1/2 -translate-y-1/2 -ml-4 flex items-center justify-center cursor-grab active:cursor-grabbing ${storyText.trim() ? 'opacity-100' : 'opacity-20 cursor-not-allowed'}`}
                    style={{ left: `${sliderProgress}%` }}
                  >
                    <div className="relative">
                      <Ship className={`w-8 h-8 text-[#FFD700] drop-shadow-[0_0_15px_#FFD700] transition-transform ${isDragging ? 'scale-125' : 'scale-100'}`} />
                      {isDragging && (
                        <div className="absolute inset-0 bg-[#FFD700]/20 blur-xl animate-pulse rounded-full" />
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>

              <button
                onClick={() => { playSound(SOUND_EFFECTS.CLICK); onClose(); }}
                disabled={isSubmitting}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors"
              >
                {t.cancel}
              </button>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
