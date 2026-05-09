import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, Footprints, Car, ArrowLeft, Tv, MessageCircle, Eye } from 'lucide-react';
import { translations, Language } from '../translations';

interface DunkirkStoryProps {
  lang: Language;
  onClose: () => void;
  onLogFeelings: () => void;
  onNeedToRest: () => void;
}

type Role = 'hider' | 'walker' | 'driver' | null;

export default function DunkirkStory({ lang, onClose, onLogFeelings, onNeedToRest }: DunkirkStoryProps) {
  const [activeRole, setActiveRole] = useState<Role>(null);
  const [interactionStep, setInteractionStep] = useState(0);
  const [walkProgress, setWalkProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  
  const t = (translations[lang] as any).dunkirk;
  const nav = translations[lang].nav;

  const handleBackToRoles = () => {
    setActiveRole(null);
    setInteractionStep(0);
    setWalkProgress(0);
    setIsHolding(false);
  };

  // Walk decay logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHolding) {
      interval = setInterval(() => {
        setWalkProgress(prev => Math.min(prev + 1.5, 100));
      }, 30);
    } else {
      interval = setInterval(() => {
        setWalkProgress(prev => Math.max(prev - 0.5, 0));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isHolding]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-black text-white flex flex-col font-sans overflow-hidden touch-none"
    >
      {/* Top Controls */}
      <div className="absolute top-4 left-4 md:top-10 md:left-10 z-[160] flex gap-4">
        <button 
          onClick={onClose}
          className="brutal-btn brutal-btn-secondary py-2 px-4 text-xs flex items-center gap-2"
        >
          <X className="w-4 h-4" /> {nav.return}
        </button>
        {activeRole && (
          <button 
            onClick={handleBackToRoles}
            className="brutal-btn brutal-btn-secondary py-2 px-4 text-xs flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!activeRole ? (
          /* Role Selection Menu */
          <motion.div 
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col items-center justify-center p-6"
          >
            <div className="text-center mb-16">
              <h1 className="font-serif italic text-6xl md:text-8xl tracking-tighter mb-4">{t.title}</h1>
              <div className="h-1 w-24 bg-[#FFD700] mx-auto opacity-50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
              <RoleCard 
                role="hider" 
                title={t.roles.hider.title} 
                sub={t.roles.hider.sub} 
                icon={<Smartphone className="w-8 h-8" />}
                onClick={() => setActiveRole('hider')}
              />
              <RoleCard 
                role="walker" 
                title={t.roles.walker.title} 
                sub={t.roles.walker.sub} 
                icon={<Footprints className="w-8 h-8" />}
                onClick={() => setActiveRole('walker')}
              />
              <RoleCard 
                role="driver" 
                title={t.roles.driver.title} 
                sub={t.roles.driver.sub} 
                icon={<Car className="w-8 h-8" />}
                onClick={() => setActiveRole('driver')}
              />
            </div>
          </motion.div>
        ) : (
          /* activeRole Perspective */
          <motion.div 
            key={activeRole}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 relative flex flex-col"
          >
            {/* View Rendering */}
            <div className="flex-1 relative overflow-hidden">
              {activeRole === 'hider' && (
                <HiderView 
                  step={interactionStep} 
                  setStep={setInteractionStep} 
                  chat={t.hider.chat}
                />
              )}
              {activeRole === 'walker' && (
                <WalkerView 
                  progress={walkProgress} 
                  isHolding={isHolding} 
                  setIsHolding={setIsHolding}
                  btnText={t.walker.holdBtn}
                />
              )}
              {activeRole === 'driver' && (
                <DriverView 
                  step={interactionStep} 
                  setStep={setInteractionStep} 
                  fragments={t.driver.fragments}
                />
              )}
            </div>

            {/* Fixed Narrative Box */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 left-0 w-full flex justify-center px-6 z-[160]"
            >
              <div className="w-full max-w-3xl bg-[#0F0F0F]/90 border-l-4 border-[#FFD700] p-6 shadow-2xl backdrop-blur-md">
                <p className="font-serif text-base md:text-lg leading-relaxed text-white/90 italic mb-6">
                   {t[activeRole].text}
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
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
                  <button 
                    onClick={onClose}
                    className="flex-1 brutal-btn py-2 px-4 text-[10px] tracking-widest bg-white text-black border-white shadow-none border-2"
                  >
                    {translations[lang].nav.return}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function RoleCard({ title, sub, icon, onClick, role }: { title: string; sub: string; icon: React.ReactNode; onClick: () => void; role: string }) {
  return (
    <motion.button
      whileHover={{ y: -10, borderColor: '#FFD700' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="p-10 bg-[#1A1A1A] border-2 border-white/5 rounded-none text-left flex flex-col gap-6 transition-colors shadow-2xl group"
    >
      <div className="p-4 bg-white/5 rounded-full w-fit text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-black transition-colors">
        {icon}
      </div>
      <div>
        <div className="text-[#FFD700] text-[10px] font-bold tracking-[0.3em] mb-2 uppercase opacity-60 group-hover:opacity-100">{sub}</div>
        <div className="font-serif text-3xl md:text-4xl italic group-hover:text-white transition-colors">{title}</div>
      </div>
    </motion.button>
  );
}

/* --- PERSPECTIVE VIEWS --- */

function HiderView({ step, setStep, chat }: { step: number; setStep: React.Dispatch<React.SetStateAction<number>>; chat: string[] }) {
  return (
    <div className="w-full h-full relative bg-[#111] overflow-hidden flex items-center justify-center">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 grayscale blur-[2px]">
        <Tv className="w-[300px] h-[300px] text-white/10" />
      </div>
      
      {/* Interaction Layer */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setStep(prev => prev + 1)}
          className="relative group p-8 rounded-3xl bg-[#222121] border border-white/10 shadow-2xl"
        >
          <Smartphone className={`w-16 h-16 transition-colors ${step > 0 ? 'text-[#FFD700]' : 'text-white/40'}`} />
          {step === 0 && (
            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 1.5 }}
               className="absolute -top-12 left-1/2 -translate-x-1/2 text-[#FFD700] font-bold text-[10px] whitespace-nowrap opacity-50"
            >
              [ CLICK TO CHECK MESSAGES ]
            </motion.div>
          )}
        </motion.button>

        {/* Floating Chat Bubbles */}
        <div className="absolute top-0 bottom-0 left-[-200px] right-[-200px] pointer-events-none">
          {chat.slice(0, step).map((text, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.5, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className={`absolute p-4 rounded-2xl bg-white/10 border border-white/10 max-w-[200px] flex items-start gap-3`}
              style={{ 
                top: `${20 + (i * 20)}%`, 
                left: i % 2 === 0 ? '25%' : '65%',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}
            >
              <MessageCircle className="w-4 h-4 text-[#FFD700] mt-1 shrink-0" />
              <p className="text-[10px] font-bold leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WalkerView({ progress, isHolding, setIsHolding, btnText }: { progress: number; isHolding: boolean; setIsHolding: React.Dispatch<React.SetStateAction<boolean>>; btnText: string }) {
  const blurVal = 10 - (progress / 10);
  const opacityVal = progress / 100;

  return (
    <div className="w-full h-full relative bg-[#0a0a0a] overflow-hidden flex items-center justify-center">
      {/* Background Highway POV */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-300"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/seed/dunkirk-highway/1920/1080?blur=10")',
          filter: `blur(${blurVal}px) grayscale(0.5) contrast(1.2)`,
          transform: `scale(${1 + (progress / 1000)})`
        }}
      />

      {/* River of Lights Overlay */}
      <div 
        className="absolute inset-0 z-[5] bg-gradient-to-t from-black via-transparent to-transparent flex items-center justify-center overflow-hidden"
        style={{ opacity: opacityVal }}
      >
        <div className="w-full h-full relative">
          {/* Simulated stream of headlights */}
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div 
              key={i}
              animate={{ y: [-500, 1000], scale: [0, 1] }}
              transition={{ repeat: Infinity, duration: 4 + Math.random() * 4, delay: Math.random() * 5 }}
              className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_20px_#fff]"
              style={{ left: `${10 + Math.random() * 80}%`, top: '-10%' }}
            />
          ))}
          <div className="absolute inset-x-0 top-1/2 h-1/2 bg-gradient-to-b from-[#FFD700]/20 to-transparent blur-3xl pointer-events-none" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <button
          onMouseDown={() => setIsHolding(true)}
          onMouseUp={() => setIsHolding(false)}
          onMouseLeave={() => setIsHolding(false)}
          onTouchStart={() => setIsHolding(true)}
          onTouchEnd={() => setIsHolding(false)}
          className="brutal-btn brutal-btn-secondary px-12 py-6 text-xl tracking-[0.2em] relative overflow-hidden group border-2 border-[#FFD700]/50"
        >
          <div className="absolute inset-0 bg-[#FFD700]/10" />
          <motion.div 
            className="absolute bottom-0 left-0 h-1 bg-[#FFD700]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
          <span className="relative z-10 font-bold">{btnText}</span>
        </button>
        <div className="mt-8 text-[10px] font-bold flex gap-2 opacity-40">
           <Footprints className={`w-4 h-4 ${isHolding ? 'animate-bounce text-[#FFD700]' : ''}`} />
           <span>WALKING TOWARD THE LIGHTS</span>
        </div>
      </div>
    </div>
  );
}

function DriverView({ step, setStep, fragments }: { step: number; setStep: React.Dispatch<React.SetStateAction<number>>; fragments: string[] }) {
  return (
    <div className="w-full h-full relative bg-[#050505] overflow-hidden flex flex-col items-center justify-start pt-20">
      {/* Background POV */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-20 blur-[3px]"
        style={{ backgroundImage: 'url("https://picsum.photos/seed/dunkirk-dash/1920/1080")' }}
      />
      
      {/* Rainy Windshield overlay */}
      <div className="absolute inset-0 z-[5] bg-black/10 backdrop-blur-[1px] pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div 
            key={i}
            animate={{ y: ['0vh', '110vh'], opacity: [0, 0.4, 0] }}
            transition={{ repeat: Infinity, duration: 2 + Math.random() * 3, delay: Math.random() * 5 }}
            className="absolute w-px h-10 bg-white/20"
            style={{ left: `${Math.random() * 100}%`, top: '-10vh' }}
          />
        ))}
      </div>

      {/* Rearview Mirror */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setStep(prev => prev + 1)}
          className={`w-[80%] max-w-sm h-24 md:h-32 bg-[#1A1A1A] border-b-4 border-l-4 border-r-4 border-white/5 rounded-b-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] flex items-center justify-center relative overflow-hidden transition-all duration-700 ${step > 0 ? 'border-[#FFD700]/30 glow-driver' : ''}`}
        >
          {/* Reflection Silhouettes */}
          <div className="absolute inset-0 flex items-end justify-center gap-4 opacity-20 grayscale pb-2 transition-opacity duration-700" style={{ opacity: step > 0 ? 0.6 : 0.2 }}>
            <div className="w-12 h-16 bg-white rounded-full blur-[4px]" />
            <div className="w-14 h-20 bg-white rounded-full blur-[5px]" />
            <div className="w-12 h-16 bg-white rounded-full blur-[4px]" />
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <Eye className={`w-6 h-6 transition-colors ${step > 0 ? 'text-[#FFD700]' : 'text-white/20'}`} />
            {step === 0 && <span className="text-[8px] font-bold tracking-[0.2em] opacity-40">[ CHECK REARVIEW MIRROR ]</span>}
          </div>
        </motion.button>

        {/* Hidden Conversation Text */}
        <div className="mt-20 w-full max-w-lg px-8">
          <AnimatePresence>
            {fragments.slice(0, step).map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8 pl-6 border-l border-[#FFD700]/40 flex items-center gap-4 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#FFD700] box-shadow-[0_0_10px_#FFD700]" />
                <p className="font-serif italic text-2xl md:text-3xl text-white/70 group-last:text-[#FFD700] group-last:text-white transition-all duration-500">
                  {text}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
