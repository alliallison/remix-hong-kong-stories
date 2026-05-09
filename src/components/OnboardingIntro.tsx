import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language } from '../translations';
import { Ship, Clock, Eye } from 'lucide-react';

interface OnboardingIntroProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onComplete: () => void;
  playSound: (url: string) => void;
}

export default function OnboardingIntro({ lang, setLang, onComplete, playSound }: OnboardingIntroProps) {
  const T = translations[lang].onboarding;

  const SOUND_EFFECTS = {
    CLICK: "https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3"
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-start md:justify-center p-4 md:p-10 text-white overflow-y-auto custom-scrollbar"
    >
      <div className="max-w-3xl w-full text-center space-y-8 md:space-y-12 py-12 md:py-10">
        {/* Logo/Icon */}
        <motion.div variants={itemVariants} className="flex justify-center">
          <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-[#FFD700] flex items-center justify-center rounded-full shadow-[0_0_30px_rgba(255,215,0,0.2)]">
            <Ship className="w-8 h-8 md:w-10 md:h-10 text-[#FFD700] animate-pulse" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h1 className="font-serif italic text-3xl md:text-6xl tracking-tight text-[#FFD700] px-2">
            {T.title}
          </h1>
          <div className="h-px w-16 md:w-24 bg-[#FFD700]/30 mx-auto" />
        </motion.div>

        {/* Body */}
        <motion.p 
          variants={itemVariants}
          className="font-serif text-base md:text-xl leading-relaxed text-white/80 max-w-2xl mx-auto italic px-4"
        >
          {T.body}
        </motion.p>

        {/* Mental Health Reminder */}
        <motion.div 
          className="space-y-3 max-w-lg mx-auto py-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <h3 className="text-[#FFD700] text-xs font-bold uppercase tracking-[0.5em] mb-2 text-center">
            {translations[lang].reminder.title}
          </h3>
          <p className="text-white/70 font-serif italic text-sm md:text-base leading-relaxed px-8 text-center">
            {translations[lang].reminder.body}
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left pt-2 md:pt-6 px-2"
        >
          <div className="p-4 md:p-6 bg-white/5 border border-white/10 space-y-2 md:space-y-3">
            <Clock className="w-5 h-5 md:w-6 md:h-6 text-[#FFD700]/60" />
            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] leading-relaxed opacity-80">
              {T.step1}
            </p>
          </div>
          <div className="p-4 md:p-6 bg-white/5 border border-white/10 space-y-2 md:space-y-3">
            <Ship className="w-5 h-5 md:w-6 md:h-6 text-[#FFD700]/60" />
            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] leading-relaxed opacity-80">
              {T.step2}
            </p>
          </div>
          <div className="p-4 md:p-6 bg-white/5 border border-white/10 space-y-2 md:space-y-3">
            <Eye className="w-5 h-5 md:w-6 md:h-6 text-[#FFD700]/60" />
            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] leading-relaxed opacity-80">
              {T.step3}
            </p>
          </div>
        </motion.div>

        {/* Language Selection */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-4 pt-6 md:pt-10">
          <span className="text-[8px] md:text-[10px] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase opacity-40">Choose Experience Language / 選擇語言</span>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <button 
              onClick={() => { playSound(SOUND_EFFECTS.CLICK); setLang('en'); }}
              className={`px-6 py-2 md:px-8 md:py-3 text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] font-bold transition-all border-2 ${lang === 'en' ? 'bg-[#FFD700] text-black border-[#FFD700]' : 'bg-transparent text-white border-white/20 hover:border-[#FFD700]/50'}`}
            >
              ENGLISH
            </button>
            <button 
              onClick={() => { playSound(SOUND_EFFECTS.CLICK); setLang('zh'); }}
              className={`px-6 py-2 md:px-8 md:py-3 text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] font-bold transition-all border-2 ${lang === 'zh' ? 'bg-[#FFD700] text-black border-[#FFD700]' : 'bg-transparent text-white border-white/20 hover:border-[#FFD700]/50'}`}
            >
              繁體中文
            </button>
          </div>
        </motion.div>

        {/* Action button */}
        <motion.div variants={itemVariants} className="pt-4 md:pt-8">
          <button 
            onClick={() => { playSound(SOUND_EFFECTS.CLICK); onComplete(); }}
            className="brutal-btn border-[#FFD700] text-[#FFD700] bg-transparent hover:bg-[#FFD700] hover:text-black hover:shadow-none transition-all px-8 py-4 md:px-12 md:py-5 text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em] shadow-[6px_6px_0px_#FFD700]/20 md:shadow-[8px_8px_0px_#FFD700]/20"
          >
            {T.action}
          </button>
        </motion.div>
      </div>

      {/* Cinematic HUD details */}
      <div className="absolute bottom-4 right-4 md:top-10 md:right-10 flex flex-col items-end text-[7px] md:text-[8px] font-mono text-[#FFD700]/20 tracking-[0.2em] pointer-events-none uppercase">
        <div>Archival Session: {new Date().toLocaleDateString()}</div>
        <div>System: Immersive View v1.0.4</div>
      </div>
    </motion.div>
  );
}
