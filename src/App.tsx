/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Ship, MessageSquareText, X, RotateCcw, SendHorizontal, Loader2, Languages, Package, Mail, Radio, BookOpen, Info, Volume2, VolumeX } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import IterationEngine from './components/IterationEngine';
import DunkirkStory from './components/DunkirkStory';
import RedSeaStory from './components/RedSeaStory';
import FocusPull2012 from './components/FocusPull2012';
import Umbrella2014 from './components/Umbrella2014';
import StorySubmitter from './components/StorySubmitter';
import { TheHorizon } from './components/TheHorizon';
import OnboardingIntro from './components/OnboardingIntro';
import PulseGrid from './components/PulseGrid';
import WindDownRoom from './components/WindDownRoom';
import { translations, Language } from "./translations";

const YEARS = ["1841", "1898", "2012", "2014", "2019", "2025"];

const SOUND_EFFECTS = {
  CLICK: "https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3",
  SPLASH: "https://assets.mixkit.co/sfx/preview/mixkit-small-water-splash-1294.mp3"
};

type ModalState = 'idle' | 'drawing' | 'analyzing' | 'ready';

interface BoatData {
  id: string;
  message: string;
  location: string;
  image: string;
  topPosition: number;
  duration: number;
  depth: 'far' | 'mid' | 'near';
  delay: number;
  isIntercepted?: boolean;
}

interface Ripple {
  id: string;
  x: number;
  y: number;
}

function BoatModal({ onClose, onLaunch, lang, playSound }: { onClose: () => void; onLaunch: (msg: string, loc: string, img: string) => void; lang: Language; playSound: (url: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#FFFFFF');
  const [modalState, setModalState] = useState<ModalState>('drawing');
  const [probability, setProbability] = useState(0);
  const [vesselMessage, setVesselMessage] = useState("");
  const [vesselLocation, setVesselLocation] = useState("Hong Kong");
  const [customLocation, setCustomLocation] = useState("");
  
  const T = translations[lang].modal;

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas || modalState !== 'drawing') return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || modalState !== 'drawing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleAnalyze = () => {
    playSound(SOUND_EFFECTS.CLICK);
    setModalState('analyzing');
    setTimeout(() => {
      setProbability(Math.floor(Math.random() * (98 - 75 + 1)) + 75);
      setModalState('ready');
    }, 2000);
  };

  const handleLaunch = () => {
    playSound(SOUND_EFFECTS.CLICK);
    const canvas = canvasRef.current;
    const imageData = canvas ? canvas.toDataURL("image/png") : "";
    const finalLocation = vesselLocation === "Other" ? customLocation : vesselLocation;
    
    // Pass back to parent
    onLaunch(vesselMessage, finalLocation, imageData);
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-[#F2F2F2] border-4 border-[#1A1A1A] w-full max-w-lg overflow-y-auto max-h-[95dvh] shadow-[12px_12px_0px_#1A1A1A] relative custom-scrollbar"
      >
        {/* Header */}
        <div className="bg-[#1A1A1A] p-4 flex justify-between items-center">
          <h2 className="text-[#F2F2F2] font-extrabold uppercase tracking-widest text-sm flex items-center gap-2">
            <Ship className="w-4 h-4" />
            {T.workshop}
          </h2>
          <button onClick={onClose} className="text-[#F2F2F2] hover:text-[#FFD700] transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="relative mb-6">
            <div className={`absolute -top-3 left-4 bg-[#F2F2F2] px-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 z-10 ${modalState !== 'drawing' ? 'hidden' : ''}`}>
              {T.surface}
            </div>
            
            <canvas
              ref={canvasRef}
              width={400}
              height={300}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={endDrawing}
              onMouseLeave={endDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={endDrawing}
              className={`w-full bg-[#333333] border-2 border-[#1A1A1A] cursor-crosshair touch-none ${modalState !== 'drawing' ? 'hidden' : ''}`}
            />
            
            {modalState === 'analyzing' && (
              <div className="h-[300px] bg-white/80 border-2 border-[#1A1A1A] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-[#2A5B75]" />
                <p className="font-serif italic text-[#1A1A1A]">{T.analyzing}</p>
              </div>
            )}

            {modalState === 'ready' && (
              <div className="h-[300px] overflow-y-auto bg-[#B2D8E5]/90 border-2 border-[#1A1A1A] flex flex-col p-6">
                <div className="text-center mb-4">
                  <h3 className="font-serif italic text-lg text-[#1A1A1A]">{T.success}</h3>
                  <div className="text-[#FFD700] font-black text-3xl">{T.probability}: {probability}%</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/70 mb-1">
                      {T.messageLabel}
                    </label>
                    <textarea 
                      value={vesselMessage}
                      onChange={(e) => setVesselMessage(e.target.value)}
                      className="w-full bg-white border border-[#1A1A1A] p-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2A5B75] resize-none h-16"
                      placeholder={T.placeholder}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/70 mb-1">
                      {T.locationLabel}
                    </label>
                    <div className="flex flex-col gap-2">
                      <select 
                        value={vesselLocation}
                        onChange={(e) => setVesselLocation(e.target.value)}
                        className="w-full bg-white border border-[#1A1A1A] p-2 text-sm focus:outline-none"
                      >
                        {Object.entries(translations[lang].locations).map(([key, value]) => (
                          <option key={key} value={key}>{value}</option>
                        ))}
                      </select>
                      
                      {vesselLocation === "Other" && (
                        <motion.input
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          type="text"
                          value={customLocation}
                          onChange={(e) => setCustomLocation(e.target.value)}
                          placeholder="Type your country..."
                          className="w-full bg-white border border-[#1A1A1A] p-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2A5B75]"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {modalState === 'drawing' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div className="flex gap-3 flex-wrap max-w-[240px]">
                  {(['#FFFFFF', '#00D4FF', '#FFD700', '#50C878', '#2A5B75', '#FB923C'] as const).map(c => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`w-8 h-8 rounded-full border-2 border-[#1A1A1A] transition-transform ${color === c ? 'scale-125 border-4' : 'hover:scale-110'} shadow-sm`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => {
                    playSound(SOUND_EFFECTS.CLICK);
                    clearCanvas();
                  }}
                  className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest transition-all bg-[#8c3b3b] hover:bg-[#9c4343] text-[#F2F2F2] px-4 py-2 shadow-[2px_2px_0px_#1A1A1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  <RotateCcw className="w-3 h-3" />
                  {T.clear}
                </button>
              </div>

              <button 
                onClick={handleAnalyze}
                className="brutal-btn w-full flex items-center justify-center gap-3"
              >
                {T.analyze}
              </button>
            </div>
          )}

          {modalState === 'ready' && (
            <div className="flex gap-4">
              <button 
                onClick={onClose}
                className="brutal-btn bg-[#9e9e9e] border-[#1A1A1A] flex-1 text-white shadow-[4px_4px_0px_#1A1A1A]"
              >
                {T.cancel}
              </button>
              <button 
                onClick={handleLaunch}
                aria-label="Set Sail"
                className="brutal-btn brutal-btn-secondary flex-[2] flex items-center justify-center gap-3"
              >
                {T.setSail}
                <SendHorizontal className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

const SAMPAN_SVG = '/Asset-Handdrawboat.png';

const INITIAL_BOATS: BoatData[] = [
  {
    id: 'seed-1',
    message: "Some memories refuse to sink.",
    location: "Victoria Harbour",
    image: SAMPAN_SVG,
    topPosition: 40,
    duration: 60,
    depth: 'mid',
    delay: -10,
    isIntercepted: true
  },
  {
    id: 'seed-2',
    message: "We are still here.",
    location: "Victoria Harbour",
    image: SAMPAN_SVG,
    topPosition: 75,
    duration: 80,
    depth: 'near',
    delay: -25,
    isIntercepted: true
  },
  {
    id: 'seed-3',
    message: "The tide always turns.",
    location: "Victoria Harbour",
    image: SAMPAN_SVG,
    topPosition: 40,
    duration: 45,
    depth: 'far',
    delay: -5,
    isIntercepted: true
  }
];

function StoryCard({ boat, onClose, lang, playSound }: { boat: BoatData; onClose: () => void; lang: Language; playSound: (url: string) => void }) {
  const T = translations[lang].card;
  const L = translations[lang].locations;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-[#F2F2F2] border-4 border-[#1A1A1A] w-full max-w-sm overflow-y-auto max-h-[90dvh] shadow-[12px_12px_0px_#1A1A1A] custom-scrollbar"
      >
        <div className="bg-[#1A1A1A] p-4 flex justify-between items-center text-[#F2F2F2]">
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">
            {boat.isIntercepted ? (T as any).interceptedTitle : T.title}
          </div>
          <button onClick={() => { playSound(SOUND_EFFECTS.CLICK); onClose(); }} className="hover:text-[#FFD700] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 flex flex-col items-center">
          <div className="w-32 h-32 mb-6 bg-white border-2 border-[#1A1A1A] rounded p-2 flex items-center justify-center">
            <img src={boat.image} alt="Vessel drawing" className="max-w-full max-h-full drop-shadow-md" />
          </div>

          <div className="text-center space-y-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#FFD700] mb-1 font-sans font-bold">{T.origin}</div>
              <div className="font-extrabold text-[#1A1A1A] tracking-wider uppercase text-sm font-sans">
                {L[boat.location as keyof typeof L] || boat.location}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 mb-1 font-sans font-bold">{T.message}</div>
              <p className="font-serif italic text-lg leading-relaxed text-[#1A1A1A]">
                "{boat.message || T.defaultMessage}"
              </p>
            </div>
          </div>

          <button 
            onClick={() => { playSound(SOUND_EFFECTS.CLICK); onClose(); }}
            className="brutal-btn w-full mt-8"
          >
            {translations[lang].nav.return}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ImmersiveStoryView({ year, era, onClose, lang, playSound, onLogFeelings, onNeedToRest }: { 
  year: string; 
  era: string; 
  onClose: () => void; 
  lang: Language; 
  playSound: (url: string) => void; 
  onLogFeelings: () => void;
  onNeedToRest: () => void;
  key?: string 
}) {
  const [actualYear, storyType] = year.includes(':') ? year.split(':') : [year, 'default'];
  const [clickedItems, setClickedItems] = useState<Set<string>>(new Set());
  const [currentText, setCurrentText] = useState<string | any | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isWorkspaceActive, setIsWorkspaceActive] = useState(false);

  const storyData = actualYear === "2025" 
    ? (storyType === 'net' ? (translations[lang] as any).story2025Net : (translations[lang] as any).story2025)
    : (actualYear === "2019" && storyType === "redsea")
      ? (translations[lang] as any).introRedSea
      : (translations[lang] as any)[`intro${actualYear}`];

  const H_2025 = (translations[lang] as any).history2025;
  const S_History = translations[lang].stories;
  const A = translations[lang].archival;
  const N = translations[lang].nav;

  useEffect(() => {
    if (actualYear === "2025" && clickedItems.size === 5 && !isComplete) {
      const timer = setTimeout(() => {
        setIsComplete(true);
        setCurrentText(A.finalThought);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [clickedItems, actualYear, A.finalThought, isComplete]);

  const handleItemClick = (id: string) => {
    setClickedItems(prev => new Set(prev).add(id));
    
    // Look for the poetic card in history2025 (e.g., 'mmsCard' for 'item-mms')
    const itemKey = id.split('-')[1];
    const cardKey = `${itemKey}Card`;
    
    if (H_2025 && cardKey in H_2025) {
      setCurrentText((H_2025 as any)[cardKey]);
    } else {
      setCurrentText(storyData?.[id]);
    }
    
    setSelectedItemId(id);
  };

  const handleClearSelection = () => {
    setCurrentText(null);
    setSelectedItemId(null);
  };

  // Condition 1: The Interactive / Intro Enabled Workspace Flow
  if (actualYear === "2025" || storyData) {
    return (
      <AnimatePresence mode="wait">
        {!isWorkspaceActive ? (
          /* Step 1: Typography Intro Card */
          <motion.div 
            key={`${year}-intro`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] immersive-bg flex flex-col items-center justify-start md:justify-center text-[#F2F2F2] overflow-y-auto p-4 py-20 md:p-10"
          >
            <button 
              onClick={() => { playSound(SOUND_EFFECTS.CLICK); onClose(); }}
              className="absolute top-4 left-4 md:top-10 md:left-10 brutal-btn brutal-btn-secondary py-2 px-4 text-xs z-[110]"
            >
              <div className="flex items-center gap-2">
                <X className="w-4 h-4" />
                {N.return}
              </div>
            </button>

            <div className="text-center md:mb-12 px-2 md:px-6 max-w-4xl w-full">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-[#FFD700] font-extrabold uppercase tracking-widest text-[10px] md:text-sm mb-4"
              >
                {storyData?.sub || era}
              </motion.div>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="font-serif italic text-5xl md:text-8xl mb-6 md:mb-12"
              >
                {actualYear}
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1.5 }}
                className="mb-8 max-w-xl mx-auto"
              >
                <h3 className="text-[#FFD700]/60 text-[10px] font-bold uppercase tracking-[0.4em] mb-3">
                  {translations[lang].reminder.title}
                </h3>
                <p className="text-white/30 font-serif italic text-xs md:text-sm leading-relaxed px-4">
                  {translations[lang].reminder.body}
                </p>
              </motion.div>

              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="story-text-container mb-12"
              >
                <p className="font-serif text-xl md:text-2xl leading-relaxed text-white/80 drop-cap-text">
                  {storyData?.intro}
                </p>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                onClick={() => { playSound(SOUND_EFFECTS.CLICK); setIsWorkspaceActive(true); }}
                className="brutal-btn brutal-btn-secondary px-8 py-4 text-sm"
              >
                {storyData?.enterBtn || "[ ENTER ]"}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* Step 2: Interactive Workspace (Or Placeholder for Net) */
          actualYear === '2019' ? (
            storyType === 'redsea' ? (
              <RedSeaStory lang={lang} onClose={onClose} onLogFeelings={onLogFeelings} onNeedToRest={onNeedToRest} />
            ) : (
              <DunkirkStory lang={lang} onClose={onClose} onLogFeelings={onLogFeelings} onNeedToRest={onNeedToRest} />
            )
          ) : actualYear === '2012' ? (
            <FocusPull2012 lang={lang} onComplete={onClose} onLogFeelings={onLogFeelings} onNeedToRest={onNeedToRest} />
          ) : actualYear === '2014' ? (
            <Umbrella2014 lang={lang} onClose={onClose} onLogFeelings={onLogFeelings} onNeedToRest={onNeedToRest} />
          ) : actualYear !== '2025' ? (
            <motion.div 
              key="placeholder-workspace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] immersive-bg flex flex-col items-center justify-center text-[#F2F2F2] p-8 text-center"
            >
              <div className="max-w-md space-y-8">
                <div className="w-16 h-16 border-2 border-[#FFD700] mx-auto flex items-center justify-center rounded-full opacity-50">
                  <Package className="w-8 h-8 text-[#FFD700] animate-pulse" />
                </div>
                <h2 className="font-serif italic text-4xl text-white/90 uppercase tracking-tighter">Archival in Progress</h2>
                <p className="font-serif text-xl text-white/50 italic leading-relaxed">
                  {A.comingSoon}
                </p>
                <button 
                  onClick={() => setIsWorkspaceActive(false)}
                  className="brutal-btn brutal-btn-secondary px-10 py-3 text-xs tracking-[0.2em]"
                >
                  [ BACK ]
                </button>
              </div>
            </motion.div>
          ) : storyType === 'net' ? (
            <IterationEngine 
              lang={lang} 
              onExit={onClose} 
            />
          ) : (
            <motion.div 
              key="2025-workspace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] immersive-bg flex flex-col items-center justify-start text-[#F2F2F2] overflow-hidden"
            >
            {/* Background Layer: The Workspace */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-black/40 z-10" />
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover grayscale-[0.5] opacity-80 z-0"
              >
                <source src="https://github.com/alliallison/masterthesis_prototype/raw/refs/heads/main/workspace-bg.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Cinematic Overlay - Dims everything behind the text box and selected icon */}
            <AnimatePresence>
              {selectedItemId && (
                <motion.div 
                  id="workspace-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/80 backdrop-blur-sm z-[15]"
                  onClick={handleClearSelection}
                />
              )}
            </AnimatePresence>

            {/* Centered Item Asset Viewer */}
            <AnimatePresence mode="wait">
              {selectedItemId && (
                <motion.div
                  key={selectedItemId}
                  initial={{ opacity: 0, scale: 0.8, x: '-50%', y: '-50%' }}
                  animate={{ opacity: 1, scale: 1, x: '-50%', y: '-70%' }}
                  exit={{ opacity: 0, scale: 0.8, x: '-50%', y: '-50%' }}
                  className="fixed top-1/2 left-1/2 z-[25] pointer-events-none"
                >
                  <img 
                    id="item-asset-viewer"
                    src={`/asset-${selectedItemId.split('-')[1]}.png`} 
                    alt="Selected archival item"
                    className="max-h-[250px] md:max-h-[400px] object-contain drop-shadow-[0_0_50px_rgba(255,215,0,0.6)]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header Info */}
            <div className="relative z-20 w-full p-4 md:p-10 flex justify-between items-start">
              <div className="space-y-1">
                <div className="text-[#FFD700] font-extrabold uppercase tracking-widest text-[8px] md:text-[10px]">
                  {N.record}: {era}
                </div>
                <h1 className="font-serif italic text-3xl md:text-5xl">{year}</h1>
              </div>

              {!isComplete && (
                <div className="flex gap-2 md:gap-4 scale-90 md:scale-100 origin-top-right">
                  <button 
                    onClick={() => setIsWorkspaceActive(false)}
                    className="brutal-btn py-2 px-4 text-xs bg-white text-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A]"
                  >
                    Back
                  </button>
                  <button 
                    onClick={onClose}
                    className="brutal-btn brutal-btn-secondary py-2 px-4 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      {N.return}
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Main Interactive Stage */}
            <div className="relative z-10 flex-1 w-full max-h-[40vh] md:max-h-[50vh] flex items-center justify-center pt-4 md:pt-8">
              <div className="relative w-full max-w-4xl aspect-video px-12 scale-90 md:scale-100">
                <ItemInteractor 
                  id="item-mms"
                  icon={<Package className="w-8 h-8" />}
                  pos={{ top: '10%', left: '15%' }}
                  isClicked={clickedItems.has('item-mms')}
                  onClick={() => handleItemClick('item-mms')}
                />
                <ItemInteractor 
                  id="item-letter"
                  icon={<Mail className="w-8 h-8" />}
                  pos={{ top: '5%', right: '20%' }}
                  isClicked={clickedItems.has('item-letter')}
                  onClick={() => handleItemClick('item-letter')}
                />
                <ItemInteractor 
                  id="item-radio"
                  icon={<Radio className="w-8 h-8" />}
                  pos={{ bottom: '20%', left: '30%' }}
                  isClicked={clickedItems.has('item-radio')}
                  onClick={() => handleItemClick('item-radio')}
                  label={H_2025?.radioItem.title}
                />
                <ItemInteractor 
                  id="item-magazine"
                  icon={<BookOpen className="w-8 h-8" />}
                  pos={{ bottom: '25%', right: '15%' }}
                  isClicked={clickedItems.has('item-magazine')}
                  onClick={() => handleItemClick('item-magazine')}
                />
                <ItemInteractor 
                  id="item-clothing"
                  icon={<Ship className="w-8 h-8" />}
                  pos={{ top: '35%', left: '45%' }}
                  isClicked={clickedItems.has('item-clothing')}
                  onClick={() => handleItemClick('item-clothing')}
                />
              </div>
            </div>

            {/* Bottom Story Box Area */}
            <div className="relative z-30 w-[95%] md:w-[90%] max-w-3xl mx-auto mt-auto mb-4 md:mb-10 flex flex-col items-center">
              <motion.div 
                key={typeof currentText === 'string' ? currentText : JSON.stringify(currentText)}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full px-5 md:px-10 py-5 md:py-6 bg-[#1A1A1A]/95 border-t-4 border-[#FFD700] max-h-[30vh] md:max-h-[35vh] flex flex-col items-center justify-start text-center shadow-2xl backdrop-blur-md"
              >
                <div className="relative w-full overflow-hidden flex-1 flex flex-col min-h-0 mb-1">
                  <div className="font-serif text-base md:text-xl leading-relaxed text-white/90 overflow-y-auto custom-scrollbar pr-2 text-left md:text-center flex-1 min-h-0">
                    {currentText && typeof currentText === 'object' ? (
                      <div className="space-y-4 pb-10">
                        <h3 className="text-[#FFD700] text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-2 drop-shadow-sm sticky top-0 bg-[#1A1A1A] z-10 py-3 border-b border-[#FFD700]/10">
                          {currentText.headline}
                        </h3>
                        <p className="text-sm md:text-lg leading-relaxed px-1">
                          {currentText.body}
                        </p>
                      </div>
                    ) : currentText ? (
                      <div className="pb-10 px-1">{currentText as string}</div>
                    ) : (
                      <span className="opacity-40 uppercase tracking-widest text-[10px] md:text-xs font-sans font-bold block py-4">{A.clickPrompt}</span>
                    )}
                  </div>
                  {/* Visual Fade Indicator for scrolling */}
                  {currentText && <div className="story-fade-indicator opacity-95" />}
                </div>

                {(currentText && currentText !== A.finalThought && !isComplete) && (
                  <div className="flex-shrink-0 w-full flex justify-center pt-2 pb-1">
                    <button 
                      onClick={handleClearSelection}
                      className="text-[10px] font-bold uppercase tracking-widest text-[#FFD700] hover:text-white transition-all bg-[#FFD700]/10 hover:bg-[#FFD700]/20 px-8 py-3 rounded-full border border-[#FFD700]/50 shadow-[0_0_20px_rgba(255,215,0,0.15)] active:scale-95"
                    >
                      — {N.back || "Back to Workspace"} —
                    </button>
                  </div>
                )}

                {isComplete && (
                  <motion.button 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={onClose}
                    className="brutal-btn brutal-btn-secondary px-8 py-3 mt-6 text-sm"
                  >
                    {N.return}
                  </motion.button>
                )}
              </motion.div>
            </div>
          </motion.div>
          )
        )}
      </AnimatePresence>
    );
  }

  // Condition 2: Historical Typography View
  if (S_History[year as keyof typeof S_History] && !isWorkspaceActive) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] immersive-bg flex flex-col items-center justify-start pt-32 md:pt-40 text-[#F2F2F2] overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 md:top-10 md:left-10 brutal-btn brutal-btn-secondary py-2 px-4 text-xs z-[110]"
        >
          <div className="flex items-center gap-2">
            <X className="w-4 h-4" />
            {N.return}
          </div>
        </button>

        <div className="text-center mb-12 px-6">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#FFD700] font-extrabold uppercase tracking-widest text-sm mb-4"
          >
            {N.record}: {era}
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-serif italic text-5xl md:text-8xl mb-8"
          >
            {year}
          </motion.h1>
        </div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="story-text-container"
        >
          <p className="font-serif text-base md:text-2xl leading-relaxed text-white/80 drop-cap-text pb-20">
            {S_History[year as keyof typeof S_History]}
          </p>
          <div className="story-fade-indicator" />
        </motion.div>

        {(actualYear === '1841' || actualYear === '1898') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 z-[110]"
          >
            <button 
              onClick={() => setIsWorkspaceActive(true)}
              className="brutal-btn brutal-btn-secondary px-10 py-3 text-xs tracking-[0.2em] shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] transition-all"
            >
              {A.enterBtn}
            </button>
          </motion.div>
        )}

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ delay: 1 }}
          className="mt-16 text-[10px] uppercase tracking-[0.5em] font-bold"
        >
          {N.archive}
        </motion.div>
      </motion.div>
    );
  }

  // Condition 3: Archival Guard (Coming Soon)
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] immersive-bg flex flex-col items-center justify-center text-[#F2F2F2] p-8"
    >
      <div className="text-center space-y-8">
        <motion.div 
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 border-2 border-[#FFD700] mx-auto flex items-center justify-center rounded-full opacity-50"
        >
          <div className="w-2 h-2 bg-[#FFD700] rounded-full animate-pulse" />
        </motion.div>
        
        <div className="space-y-4 story-text-container">
          <div className="flex flex-col items-center">
            <h2 className="font-serif italic text-4xl text-white/90 mb-4">{year}</h2>
            <p className="font-serif text-xl text-white/60 italic max-w-md mx-auto pb-12">
              {A.comingSoon}
            </p>
            <div className="story-fade-indicator" />
          </div>
        </div>

        <button 
          onClick={onClose}
          className="brutal-btn brutal-btn-secondary px-8 py-4 mt-12"
        >
          {N.return}
        </button>
      </div>
    </motion.div>
  );
}

function ItemInteractor({ id, icon, pos, isClicked, onClick, label }: { id: string; icon: React.ReactNode; pos: any; isClicked: boolean; onClick: () => void; label?: string }) {
  return (
    <motion.button
      whileHover={!isClicked ? { scale: 1.15 } : {}}
      whileTap={!isClicked ? { scale: 0.95 } : {}}
      onClick={onClick}
      className={`absolute flex flex-col items-center justify-center transition-all duration-500 ${isClicked ? 'opacity-40 grayscale-[0.8] cursor-default' : 'z-30'}`}
      style={pos}
    >
      <div className={`relative p-4 rounded-full border-2 transition-all duration-700 ${isClicked ? 'border-white/20 text-white/30 shadow-none' : 'border-[#FFD700] text-[#F2F2F2] shadow-[0_0_35px_rgba(255,214,0,0.7)] hover:shadow-[0_0_50px_rgba(255,214,0,0.9)]'}`}>
        {!isClicked && (
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-[#FFD700]/40"
          />
        )}
        <div className="relative z-10">{icon}</div>
      </div>
      <div className={`mt-2 text-[8px] font-bold uppercase tracking-widest transition-opacity duration-500 ${isClicked ? 'opacity-30' : 'opacity-100 text-[#FFD700] drop-shadow-md'}`}>
        {label || id.split('-')[1]}
      </div>
    </motion.button>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isBoatModalOpen, setIsBoatModalOpen] = useState(false);
  const [isEmotionLogVisible, setIsEmotionLogVisible] = useState(false);
  const [isDecompressionVisible, setIsDecompressionVisible] = useState(false);
  const [hasViewedStory, setHasViewedStory] = useState(false);
  const [isStorySubmitterOpen, setIsStorySubmitterOpen] = useState(false);
  const [selectedBoat, setSelectedBoat] = useState<BoatData | null>(null);
  const [activeStoryYear, setActiveStoryYear] = useState<string | null>(null);
  const [boats, setBoats] = useState<BoatData[]>(INITIAL_BOATS);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [hasSubmittedBoat, setHasSubmittedBoat] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isHorizonVisible, setIsHorizonVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playSound = (url: string) => {
    if (isMuted) return;
    const sound = new Audio(url);
    sound.volume = 0.4;
    sound.play().catch(e => console.log("Sound play failed:", e));
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted || isDecompressionVisible;
    }
  }, [isMuted, isDecompressionVisible]);

  useEffect(() => {
    // Attempt to play audio when onboarding is closed (user interaction confirmed)
    if (!showOnboarding && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio autoplay suppressed:", e));
    }

    // Fallback: Start audio on first click if onboarding was already completed
    const handleFirstClick = () => {
      if (audioRef.current && !showOnboarding) {
        audioRef.current.play().catch(e => console.log("Audio play failed on first click:", e));
        window.removeEventListener('click', handleFirstClick);
      }
    };
    
    if (!showOnboarding) {
      window.addEventListener('click', handleFirstClick);
    }
    
    return () => window.removeEventListener('click', handleFirstClick);
  }, [showOnboarding]);
  
  const T = translations[lang].nav;
  const eras: Record<string, string> = translations[lang].eras;

  useEffect(() => {
    const hasVisited = localStorage.getItem('onboarding-completed-v2');
    if (!hasVisited) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    localStorage.setItem('onboarding-completed-v2', 'true');
    // Ensure audio starts on explicit user interaction
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed on interaction:", e));
    }
  };

  const handleLaunchBoat = (message: string, location: string, image: string) => {
    const depthRand = Math.random();
    let depth: 'far' | 'mid' | 'near' = 'mid';
    let topPosition = 60;
    let duration = 30;

    if (depthRand < 0.3) { // Background
      depth = 'far';
      topPosition = Math.floor(Math.random() * 10) + 40; // 40-50% from top
      duration = Math.floor(Math.random() * 30) + 60; // 60-90s
    } else if (depthRand > 0.7) { // Foreground
      depth = 'near';
      topPosition = Math.floor(Math.random() * 10) + 75; // 75-85% from top
      duration = Math.floor(Math.random() * 15) + 30; // 30-45s
    } else { // Midground
      depth = 'mid';
      topPosition = Math.floor(Math.random() * 20) + 55; // 55-75% from top
      duration = Math.floor(Math.random() * 20) + 45; // 45-65s
    }

    // Calculate delay so it starts appearing almost immediately
    // Animation starts at -10%
    const delay = -(duration * 0.1);

    const newBoat: BoatData = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      location,
      image,
      topPosition,
      duration,
      depth,
      delay
    };
    
    setBoats(prev => [...prev, newBoat]);
    setHasSubmittedBoat(true);
    playSound(SOUND_EFFECTS.SPLASH);
  };

  const handleHarbourClick = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const id = Math.random().toString(36).substr(2, 9);
    setRipples(prev => [...prev, { id, x, y }]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 1500);
  };

  return (
    <main className="relative h-[100dvh] w-[100dvw] overflow-hidden flex flex-col font-sans text-[#1A1A1A] transition-colors duration-2000 overscroll-none touch-none" style={{ backgroundColor: 'black' }}>
      {/* Layer 1: Static Image Background */}
      <div 
        className={`absolute inset-0 app-gradient transition-opacity duration-2000 ease-in-out ${hasSubmittedBoat ? 'opacity-100' : 'opacity-0'}`} 
        style={{ zIndex: 0 }}
      />
      
      {/* Layer 2: Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-2000 ease-in-out ${hasSubmittedBoat ? 'opacity-0' : 'opacity-100'}`}
        style={{ zIndex: 0 }}
      >
        <source src="https://github.com/alliallison/masterthesis_prototype/raw/refs/heads/main/harbour-intro.mp4" type="video/mp4" />
      </video>

      {/* UI Content Wrapper */}
      <div className="relative z-10 flex flex-col h-full w-full pointer-events-none">
        <div className="pointer-events-auto flex flex-col h-full w-full">
      <header className="absolute top-0 left-0 w-full z-20 h-[100px] md:h-[120px] glass-light flex items-center px-0 md:px-10">
        <div className="absolute top-1 left-2 bg-black/50 text-white text-[9px] md:text-[11px] px-2 py-0.5 rounded uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_15px_#FFD700] hover:text-[#FFD700] cursor-default z-30">{T.timeline}</div>
        <div className="w-full h-full pt-6 md:pt-0 overflow-x-auto no-scrollbar flex items-center group/timeline">
          <div className="min-w-full flex justify-between items-center px-6 md:px-4 gap-8 md:gap-4 h-full">
            <div className="absolute top-1/2 left-0 w-full h-px bg-[#1A1A1A] opacity-10 -z-10 hidden md:block" />
            
            {Object.entries(eras).map(([year, era]) => {
              const is2025 = year === "2025";
              const is2019 = year === "2019";
              const isActiveYear = activeStoryYear?.split(':')[0] === year || (!activeStoryYear && is2025);
              
              return (
                <motion.div 
                  key={year}
                  className={`year-marker group text-center transition-all shrink-0 flex flex-col items-center min-w-[70px] md:min-w-fit ${isActiveYear ? 'active scale-105 md:scale-110' : 'opacity-60 hover:opacity-100'}`}
                >
                  <div onClick={() => {
                    playSound(SOUND_EFFECTS.CLICK);
                    if (is2025) setActiveStoryYear("2025:depot");
                    else if (is2019) setActiveStoryYear("2019:redsea");
                    else setActiveStoryYear(year);
                  }} className="cursor-pointer">
                    <span className="year">{year}</span>
                  </div>
                  {is2025 ? (
                    <div className="flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1 mt-1 font-sans">
                      <button 
                        onClick={(e) => { e.stopPropagation(); playSound(SOUND_EFFECTS.CLICK); setActiveStoryYear("2025:depot"); }}
                        className={`text-[9px] md:text-[11px] font-bold uppercase tracking-tight md:tracking-widest transition-all p-1 hover:text-[#FFD700] rounded whitespace-nowrap ${activeStoryYear === "2025:depot" || (!activeStoryYear) ? 'text-[#FFD700] bg-black/10' : 'text-[#1A1A1A]/40'}`}
                      >
                        {translations[lang].timeline?.year2025.subLabel1}
                      </button>
                      <span className="text-[8px] opacity-20 hidden md:inline">•</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); playSound(SOUND_EFFECTS.CLICK); setActiveStoryYear("2025:net"); }}
                        className={`text-[9px] md:text-[11px] font-bold uppercase tracking-tight md:tracking-widest transition-all p-1 hover:text-[#FFD700] rounded whitespace-nowrap ${activeStoryYear === "2025:net" ? 'text-[#FFD700] bg-black/10' : 'text-[#1A1A1A]/40'}`}
                      >
                        {translations[lang].timeline?.year2025.subLabel2}
                      </button>
                    </div>
                  ) : is2019 ? (
                    <div className="flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1 mt-1 font-sans">
                      <button 
                        onClick={(e) => { e.stopPropagation(); playSound(SOUND_EFFECTS.CLICK); setActiveStoryYear("2019:redsea"); }}
                        className={`text-[9px] md:text-[11px] font-bold uppercase tracking-tight md:tracking-widest transition-all p-1 hover:text-[#FFD700] rounded whitespace-nowrap ${activeStoryYear === "2019:redsea" ? 'text-[#FFD700] bg-black/10' : 'text-[#1A1A1A]/40'}`}
                      >
                        {translations[lang].timeline?.year2019.subLabel1}
                      </button>
                      <span className="text-[8px] opacity-20 hidden md:inline">•</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); playSound(SOUND_EFFECTS.CLICK); setActiveStoryYear("2019:dunkirk"); }}
                        className={`text-[9px] md:text-[11px] font-bold uppercase tracking-tight md:tracking-widest transition-all p-1 hover:text-[#FFD700] rounded whitespace-nowrap ${activeStoryYear === "2019:dunkirk" ? 'text-[#FFD700] bg-black/10' : 'text-[#1A1A1A]/40'}`}
                      >
                        {translations[lang].timeline?.year2019.subLabel2}
                      </button>
                    </div>
                  ) : (
                    <div onClick={() => setActiveStoryYear(year)} className="cursor-pointer">
                      <span className="era">{era}</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main harbour content wrapped in AnimatePresence */}
      <AnimatePresence mode="wait">
        {!activeStoryYear ? (
          <motion.div 
            key="harbour-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col h-full relative"
          >
            <audio 
              ref={audioRef}
              src="/ocean-sea-soft-waves-121349.mp3"
              loop
              preload="auto"
              onCanPlay={(e) => {
                e.currentTarget.volume = 0.5;
              }}
              onError={(e) => {
                console.error("Audio failed to load from /ocean-sea-soft-waves-121349.mp3. Check if file is valid.", e);
              }}
            />
            {/* Meta Controls (Bottom Right) */}
            <div className="absolute bottom-32 md:bottom-10 right-6 md:right-10 flex items-center gap-3 md:gap-4 z-[200] pointer-events-auto">
              {/* Audio Toggle */}
              <button 
                onClick={() => {
                  setIsMuted(prev => !prev);
                  if (isMuted) playSound(SOUND_EFFECTS.CLICK);
                }}
                className={`w-12 h-12 flex items-center justify-center transition-all border-2 rounded-full shadow-[4px_4px_0px_#1A1A1A] active:translate-x-0.5 active:translate-y-0.5 ${
                  isMuted 
                    ? "bg-white/10 text-white/40 border-white/20" 
                    : "bg-[#FFD700] text-[#1A1A1A] border-[#1A1A1A] hover:bg-white"
                }`}
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
              </button>

              {/* Help/Onboarding Trigger */}
              <button 
                onClick={() => {
                  setShowOnboarding(true);
                  playSound(SOUND_EFFECTS.CLICK);
                }}
                className="w-12 h-12 flex items-center justify-center bg-[#FFD700] border-2 border-[#1A1A1A] rounded-full hover:bg-white transition-all shadow-[4px_4px_0px_#1A1A1A] active:translate-x-0.5 active:translate-y-0.5"
                title="About the Archive"
              >
                <Info className="w-6 h-6 text-[#1A1A1A]" />
              </button>
            </div>
            <div className="flex-1 w-full max-w-7xl mx-auto mt-4 md:mt-5 mb-0 harbour-border relative overflow-hidden border-x-0 sm:border-x-2">
              <AnimatePresence mode="wait">
                {isHorizonVisible ? (
                  <TheHorizon key="horizon" onClose={() => setIsHorizonVisible(false)} playSound={playSound} />
                ) : (
                  <motion.div 
                    key="harbour"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleHarbourClick}
                    className="absolute inset-0 cursor-crosshair"
                  >
                    <div className="absolute top-2 left-2 z-20 bg-black/50 text-white text-[9px] px-2 py-0.5 rounded uppercase tracking-tighter transition-all duration-300 hover:shadow-[0_0_15px_#FFD700] hover:text-[#FFD700] cursor-default">Victoria Harbour</div>
                    
                    {/* Water Ripples */}
                    {ripples.map(ripple => (
                      <div 
                        key={ripple.id} 
                        className="ripple"
                        style={{ left: ripple.x, top: ripple.y }}
                      />
                    ))}

                    {/* Floating Boats */}
                    {boats.map((boat) => {
                      const depthStyles = {
                        far: { filter: 'brightness(1.1) blur(0px)', zIndex: 5 },
                        mid: { filter: 'brightness(1.2) blur(0px)', zIndex: 10 },
                        near: { filter: 'brightness(1.4) blur(0px)', zIndex: 15 }
                      };

                      return (
                        <div 
                          key={boat.id}
                          className={`floating-boat boat-${boat.depth}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            playSound(SOUND_EFFECTS.CLICK);
                            setSelectedBoat(boat);
                          }}
                          style={{ 
                            top: `${boat.topPosition}%`, 
                            animationName: `bobbing, drifting`,
                            animationDuration: `3.5s, ${boat.duration}s`,
                            animationDelay: `0s, ${boat.delay}s`,
                            animationTimingFunction: 'ease-in-out, linear',
                            animationIterationCount: 'infinite, infinite',
                            ...depthStyles[boat.depth]
                          }}
                          data-message={boat.message}
                          data-location={boat.location}
                        >
                          <img src={boat.image} alt="Hand-drawn boat" />
                        </div>
                      );
                    })}

                    {/* Subtle Transition to Horizon */}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.6 }}
                      whileHover={{ opacity: 1, backgroundColor: 'rgba(0,0,0,0.8)' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound(SOUND_EFFECTS.CLICK);
                        setIsHorizonVisible(true);
                      }}
                      className="absolute top-1/2 -translate-y-1/2 right-4 z-20 bg-black/60 text-white text-[8px] font-bold uppercase tracking-[0.3em] px-3 py-1.5 border border-white/20 transition-all"
                    >
                      [ {translations[lang].trauma.horizon} ]
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Layer: Action Controls */}
            <footer className="relative shrink-0 z-20 w-full h-auto px-4 md:px-10 flex flex-wrap justify-center items-end pb-8 gap-2 md:gap-8 bg-gradient-to-t from-black/50 to-transparent pt-10">
              <div className="absolute top-2 left-2 bg-black/50 text-white text-[9px] px-2 py-0.5 rounded uppercase tracking-tighter">Controls</div>
              
              <motion.button
                onClick={() => setIsBoatModalOpen(true)}
                whileTap={{ scale: 0.98, x: 4, y: 4 }}
                aria-label="Launch Boat"
                className="brutal-btn brutal-btn-active"
              >
                {T.drawBoat}
              </motion.button>

              <button 
                onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
                className="brutal-btn flex items-center gap-2 bg-[#F2F2F2] hover:bg-[#FFD700] hover:text-[#1A1A1A] transition-all shadow-[6px_6px_0px_#1A1A1A] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]"
              >
                <Languages className="w-4 h-4 hidden md:block" />
                {T.langToggle}
              </button>

              <motion.button
                onClick={() => setIsStorySubmitterOpen(true)}
                whileTap={{ scale: 0.98, x: 4, y: 4 }}
                className="brutal-btn brutal-btn-secondary brutal-btn-active"
              >
                {T.submitStory}
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => {
                  playSound(SOUND_EFFECTS.CLICK);
                  setIsEmotionLogVisible(true);
                }}
                whileTap={{ scale: 0.98, x: 4, y: 4 }}
                className="brutal-btn brutal-btn-active bg-emerald-50 text-emerald-900 border-emerald-900"
              >
                {translations[lang].trauma.logFeelings}
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => {
                  playSound(SOUND_EFFECTS.CLICK);
                  setIsDecompressionVisible(true);
                }}
                whileTap={{ scale: 0.98, x: 4, y: 4 }}
                className="brutal-btn brutal-btn-active bg-indigo-50 text-indigo-900 border-indigo-900"
              >
                {translations[lang].trauma.needToRest}
              </motion.button>
            </footer>
          </motion.div>
        ) : (
          <ImmersiveStoryView 
            key="story-view"
            year={activeStoryYear} 
            era={eras[activeStoryYear]} 
            onClose={() => {
              playSound(SOUND_EFFECTS.CLICK);
              setActiveStoryYear(null);
              setHasViewedStory(true);
            }} 
            lang={lang}
            playSound={playSound}
            onLogFeelings={() => setIsEmotionLogVisible(true)}
            onNeedToRest={() => setIsDecompressionVisible(true)}
          />
        )}
      </AnimatePresence>

      {/* Modal Overlay */}
      <AnimatePresence>
        {showOnboarding && (
          <OnboardingIntro 
            lang={lang} 
            setLang={setLang}
            onComplete={handleOnboardingComplete} 
            playSound={playSound}
          />
        )}
        {isBoatModalOpen && (
          <BoatModal 
            onClose={() => {
              playSound(SOUND_EFFECTS.CLICK);
              setIsBoatModalOpen(false);
            }} 
            onLaunch={handleLaunchBoat}
            lang={lang}
            playSound={playSound}
          />
        )}
        {isStorySubmitterOpen && (
          <StorySubmitter 
            isOpen={isStorySubmitterOpen}
            onClose={() => {
              playSound(SOUND_EFFECTS.CLICK);
              setIsStorySubmitterOpen(false);
            }}
            lang={lang}
            playSound={playSound}
          />
        )}
        {selectedBoat && (
          <StoryCard 
            boat={selectedBoat} 
            onClose={() => {
              playSound(SOUND_EFFECTS.CLICK);
              setSelectedBoat(null);
            }} 
            lang={lang}
            playSound={playSound}
          />
        )}
        {isEmotionLogVisible && (
          <PulseGrid 
            lang={lang}
            onClose={() => {
              playSound(SOUND_EFFECTS.CLICK);
              setIsEmotionLogVisible(false);
            }} 
          />
        )}
        {isDecompressionVisible && (
          <WindDownRoom 
            lang={lang}
            onClose={() => {
              playSound(SOUND_EFFECTS.CLICK);
              setIsDecompressionVisible(false);
            }} 
          />
        )}
      </AnimatePresence>

        </div>
      </div>

      {/* Ambient noise texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </main>
  );
}
