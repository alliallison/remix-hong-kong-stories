import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Laptop, GitCommit, CheckCircle, MapPin, Users, Activity, ExternalLink, Loader2 } from 'lucide-react';
import { translations, Language } from '../translations';

interface IterationEngineProps {
  lang: Language;
  onExit: () => void;
}

const CodeRain = ({ active, fast }: { active: boolean; fast: boolean }) => {
  const [lines, setLines] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const snippets = [
    'import { useState, useEffect } from "react";',
    'const [status, setStatus] = useState("idle");',
    'await fetch("/api/log", { method: "POST" });',
    'export default function EmergencyApp() {',
    '  return <div className="p-4 bg-red-500">',
    '    <h1>Status Update</h1>',
    '    <button onClick={handleUpdate}>Update</button>',
    '  </div>',
    '  const handleUpdate = () => setStatus("reporting");',
    '  bypassRateLimit(true);',
    '  forceDeploy("production");',
    '  console.log("Emergency protocol active");',
    '  const neighbors = ["Block A", "Block B", "Block C"];',
    '  neighbors.map(n => registerObserver(n));',
    '  // Speed is everything. Done in 30 mins.',
    '  optimizeForLoad(20000);',
    '  // Verifying security headers...',
    '  Helmet.hideTarget(true);'
  ];

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setLines(prev => {
        const newLine = snippets[Math.floor(Math.random() * snippets.length)];
        return [...prev.slice(-30), newLine];
      });
    }, fast ? 15 : 50);
    return () => clearInterval(interval);
  }, [active, fast]);

  return (
    <div className="font-mono text-[10px] md:text-sm text-amber-500/60 overflow-hidden h-full whitespace-pre">
      {lines.map((line, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          {line}
        </motion.div>
      ))}
    </div>
  );
};

const GitCommits = () => {
  const commits = [
    'added: verification system',
    'added: localized map',
    'optimized: load times',
    'deployed: production',
    'fix: responsive layout for mobile',
    'feat: real-time status syncing',
    'security: end-to-end encryption added',
    'ui: theme adjustments for readability',
    'data: auto-save locally enabled',
    'network: p2p fallback integrated'
  ];

  return (
    <div className="font-mono text-xs md:text-base text-green-400 space-y-3 p-6">
      {commits.map((msg, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.2 }}
          className="flex items-center gap-3"
        >
          <GitCommit className="w-4 h-4 text-green-500" />
          <span className="opacity-40 text-[10px]">{Math.random().toString(16).slice(2, 8)}</span>
          <span>{msg}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default function IterationEngine({ lang, onExit }: IterationEngineProps) {
  const [phase, setPhase] = useState(1);
  const [typingText, setTypingText] = useState("");
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isCooldown, setIsCooldown] = useState(false);
  
  const holdIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const snapBackIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const t = translations[lang].iteration;

  useEffect(() => {
    if (phase === 2) {
      const fullText = "Emergency detected. Target: Wang Fuk Court. Google Sheet at max capacity. Generate Next.js web app to log safe status. Bypass rate limits. Go.";
      let i = 0;
      setTypingText("");
      const timer = setInterval(() => {
        setTypingText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(timer);
      }, 30);
      return () => clearInterval(timer);
    }
  }, [phase]);

  // Handle Hold Logic
  useEffect(() => {
    if (isHolding && !isCooldown && phase < 3) {
      holdIntervalRef.current = setInterval(() => {
        setHoldProgress(prev => {
          if (prev >= 100) return 100;
          return prev + (100 / (2500 / 50)); // 2500ms total
        });
      }, 50);
    } else {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    }

    return () => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    };
  }, [isHolding, isCooldown, phase]);

  // Handle Success & Transition
  useEffect(() => {
    if (holdProgress >= 100) {
      setPhase(prev => prev + 1);
      setHoldProgress(0);
      setIsHolding(false);
      setIsCooldown(true);
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
      
      setTimeout(() => {
        setIsCooldown(false);
      }, 1500);
    }
  }, [holdProgress]);

  // Handle Snap Back
  useEffect(() => {
    if (!isHolding && holdProgress > 0 && holdProgress < 100) {
      snapBackIntervalRef.current = setInterval(() => {
        setHoldProgress(prev => {
          if (prev <= 0) {
            if (snapBackIntervalRef.current) clearInterval(snapBackIntervalRef.current);
            return 0;
          }
          return prev - 10;
        });
      }, 30);
    } else {
      if (snapBackIntervalRef.current) clearInterval(snapBackIntervalRef.current);
    }
    return () => {
      if (snapBackIntervalRef.current) clearInterval(snapBackIntervalRef.current);
    };
  }, [isHolding]);

  const handleHoldStart = () => {
    if (isCooldown || phase >= 3) return;
    setIsHolding(true);
  };

  const handleHoldEnd = () => {
    setIsHolding(false);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black text-white flex flex-col md:flex-row overflow-hidden font-sans select-none">
      
      {/* Left Column: Terminal / Builder */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#0D0D0D] border-b md:border-b-0 md:border-r border-white/10 relative flex flex-col">
        <div className="p-4 border-b border-white/10 flex items-center gap-2 bg-[#1A1A1A]">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
          <span className="text-[10px] uppercase tracking-widest opacity-40 ml-2 font-mono">Terminal — iteration_{phase}.sh</span>
        </div>
        
        <div className="flex-1 p-6 overflow-hidden">
          {phase === 1 && (
            <div className="font-mono text-[10px] md:text-sm text-green-500/40 whitespace-pre overflow-hidden h-full">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={isHolding ? { y: [0, -100] } : {}}
                  transition={isHolding ? { duration: 0.2, repeat: Infinity, ease: "linear" } : {}}
                >
                  {JSON.stringify({ timestamp: Date.now(), load: Math.random() * 100, status: "ERR_CAPACITY" })}
                </motion.div>
              ))}
            </div>
          )}
          
          {phase === 2 && (
            <div className="flex flex-col h-full">
              <div className="font-mono text-amber-500 text-sm md:text-lg mb-4 h-[60px]">
                {typingText}<span className="animate-pulse">|</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <CodeRain active={phase === 2} fast={isHolding} />
              </div>
            </div>
          )}
          
          {phase === 3 && <GitCommits />}
        </div>
      </div>

      {/* Right Column: Output / App */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#1A1A1A] relative flex flex-col items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.div 
              key="sheet"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="w-full max-w-lg h-full max-h-[350px] bg-white text-black p-0 overflow-hidden shadow-2xl relative"
            >
              <div className="bg-[#4285F4] text-white p-2 text-xs flex justify-between items-center">
                <span className="font-bold">Wang Fuk Court Safety Log</span>
                <span className="p-1 px-2 border border-white/20 rounded cursor-pointer">Share</span>
              </div>
              <div className="grid grid-cols-4 border-b border-gray-300 bg-gray-100 text-[10px] font-bold">
                <div className="p-2 border-r border-gray-300">Name</div>
                <div className="p-2 border-r border-gray-300">Block</div>
                <div className="p-2 border-r border-gray-300">Status</div>
                <div className="p-2">Update Time</div>
              </div>
              <div className="divide-y divide-gray-200">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="grid grid-cols-4 text-[9px]">
                    <div className="p-2 border-r border-gray-200 h-8">User_{i}</div>
                    <div className="p-2 border-r border-gray-200">{String.fromCharCode(65+i)}</div>
                    <div className="p-2 border-r border-gray-200 font-bold text-green-600">SAFE</div>
                    <div className="p-2 text-gray-400">12:0{i} PM</div>
                  </div>
                ))}
              </div>
              
              {/* Floating Cursors */}
              {[
                { name: 'Anonymous Fox', color: '#ff5722', top: '20%', left: '30%' },
                { name: 'Anonymous Nyan Cat', color: '#4caf50', top: '60%', left: '70%' },
                { name: 'Anonymous Hippo', color: '#2196f3', top: '40%', left: '20%' },
                { name: 'Anonymous Giraffe', color: '#fbc02d', top: '15%', left: '60%' }
              ].map((c, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    x: [0, Math.random() * 20 - 10, 0], 
                    y: [0, Math.random() * 20 - 10, 0] 
                  }}
                  transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                  className="absolute pointer-events-none"
                  style={{ top: c.top, left: c.left }}
                >
                  <div className="w-1 h-3 rotate-[15deg] origin-top" style={{ backgroundColor: c.color }} />
                  <div className="text-[8px] p-0.5 px-1 whitespace-nowrap text-white rounded" style={{ backgroundColor: c.color }}>
                    {c.name}
                  </div>
                </motion.div>
              ))}
              
              <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center animate-pulse pointer-events-none">
                <span className="bg-red-600 text-white p-1 px-4 text-[10px] font-bold rounded shadow-lg">ERROR: CONNECTION CAPACITY REACHED</span>
              </div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-sm bg-[#222] border border-white/10 p-6 rounded-lg shadow-2xl space-y-4"
            >
              <h2 className="text-[#FFD700] text-sm font-bold uppercase tracking-widest border-b border-[#FFD700]/20 pb-4 mb-2 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Safe Response v1.0.2
              </h2>
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase opacity-40">Your Name</label>
                  <div className="w-full p-2 bg-black/50 border border-white/10 rounded cursor-not-allowed">Anonymous User</div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase opacity-40">Your Block</label>
                  <div className="w-full p-2 bg-black/50 border border-white/10 rounded cursor-not-allowed">Select Block</div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase opacity-40">Security Status</label>
                  <button className="w-full p-2 bg-green-600/20 text-green-400 border border-green-500/30 rounded font-bold">REPORT: I AM SAFE</button>
                </div>
                <button className="w-full p-3 bg-[#FFD700] text-[#1A1A1A] font-bold uppercase tracking-widest text-xs rounded transition-all hover:scale-105 active:scale-95">Submit Status</button>
              </div>
            </motion.div>
          )}

          {phase === 3 && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg bg-[#222] border border-white/10 rounded-lg shadow-2xl flex flex-col h-[400px] overflow-hidden"
            >
              <div className="p-4 bg-[#FFD700] text-[#1A1A1A] flex justify-between items-center">
                <span className="font-bold flex items-center gap-2 text-xs">
                  <MapPin className="w-4 h-4" /> 
                  COMMUNITY RESPONSE NET
                </span>
                <span className="text-[10px] font-bold opacity-70">v.PROD.2025</span>
              </div>
              
              <div className="flex-1 flex overflow-hidden">
                <div className="w-1/3 p-4 border-r border-white/5 space-y-4">
                  <div className="p-3 bg-black/30 rounded border border-white/5">
                    <div className="text-[8px] opacity-40 uppercase">Total Safe</div>
                    <div className="text-xl font-bold flex items-center gap-2">
                       1,482
                       <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                  <div className="p-3 bg-black/30 rounded border border-white/5">
                    <div className="text-[8px] opacity-40 uppercase">Reports/Min</div>
                    <div className="text-xl font-bold text-[#FFD700]">42</div>
                  </div>
                </div>
                
                <div className="flex-1 bg-[#1A1A1A] relative overflow-hidden flex flex-col">
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                     <div className="absolute top-[20%] left-[30%] w-20 h-20 rounded-full bg-[#FFD700] blur-xl opacity-20 animate-pulse" />
                     <div className="absolute top-[60%] left-[50%] w-24 h-24 rounded-full bg-[#FFD700] blur-2xl opacity-10" />
                  </div>
                  
                  <div className="flex-1 flex flex-col p-6 items-center justify-center text-center">
                    <MapPin className="w-8 h-8 text-[#FFD700] mb-2 animate-bounce" />
                    <div className="text-[10px] font-bold tracking-widest opacity-40 uppercase mb-1">Live Map Active</div>
                    <div className="text-[8px] italic opacity-30 mt-4 leading-relaxed">
                      Verification system established.<br/>Localized nodes communicating.<br/>Latency: 14ms
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-3 border-t border-white/5 flex gap-2">
                 <button className="flex-1 p-2 bg-white/5 hover:bg-white/10 transition-colors text-[9px] font-bold border border-white/10 flex items-center justify-center gap-2">
                   <Users className="w-3 h-3" /> VOLUNTEER LIST
                 </button>
                 <button className="flex-1 p-2 bg-[#FFD700]/10 hover:bg-[#FFD700]/20 text-[#FFD700] transition-colors text-[9px] font-bold border border-[#FFD700]/20 flex items-center justify-center gap-2">
                   <ExternalLink className="w-3 h-3" /> RESOURCES
                 </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Narrative Box Floating Overlay */}
      <div className="absolute bottom-20 md:bottom-28 left-0 w-full flex justify-center px-4 pointer-events-none">
        <motion.div 
          key={phase}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-2xl bg-[#0F0F0F]/90 border-l-4 border-[#FFD700] p-4 md:p-6 shadow-2xl backdrop-blur-md pointer-events-auto"
        >
          <div className="font-serif text-sm md:text-lg leading-relaxed text-white/90">
            {phase === 1 && t.phase1.text}
            {phase === 2 && t.phase2.text}
            {phase === 3 && t.phase3.text}
          </div>
        </motion.div>
      </div>

      {/* Action Button */}
      <div className="absolute bottom-6 md:bottom-10 left-0 w-full flex justify-center px-4">
        <motion.button
          whileHover={!isCooldown ? { scale: 1.05 } : {}}
          whileTap={!isCooldown ? { scale: 0.95 } : {}}
          onMouseDown={handleHoldStart}
          onMouseUp={handleHoldEnd}
          onMouseLeave={handleHoldEnd}
          onTouchStart={handleHoldStart}
          onTouchEnd={handleHoldEnd}
          onClick={() => {
            if (phase === 3) onExit();
          }}
          className={`brutal-btn brutal-btn-secondary px-12 py-3 md:py-4 text-xs md:text-sm font-bold tracking-[0.2em] shadow-[0_0_30px_rgba(255,215,0,0.3)] overflow-hidden relative ${isCooldown ? 'opacity-50 grayscale cursor-not-allowed pointer-events-none' : 'bg-[#FFD700] text-[#1A1A1A] hover:shadow-[0_0_50px_rgba(255,215,0,0.5)]'}`}
        >
          {/* Progress Bar Background */}
          {phase < 3 && (
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${holdProgress}%` }}
              className="absolute top-0 left-0 h-full bg-black/20 pointer-events-none z-0"
            />
          )}

          <span className="relative z-10 flex items-center gap-3">
            {isHolding && <Loader2 className="w-4 h-4 animate-spin" />}
            {isCooldown ? t.labels.deploying : 
             phase === 3 ? t.labels.return : 
             isHolding ? t.labels.compiling : t.labels.hold}
          </span>
        </motion.button>
      </div>

      {/* Intro Overlay Text */}
      <div className="absolute top-10 left-0 w-full flex justify-center pointer-events-none">
        <div className="text-[#FFD700] font-sans font-bold uppercase tracking-[0.4em] text-[10px] border-b border-[#FFD700]/20 pb-2">
          {translations[lang].story2025Net.sub}
        </div>
      </div>
      
    </div>
  );
}
