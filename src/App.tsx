import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, Info, Heart, Stars, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const FLAMES_MAP = {
  'F': { title: "Friends", emoji: "🤝", desc: "A bond built on laughter, loyalty, and a lifelong connection.", color: "text-blue-400", glow: "shadow-blue-500/50" },
  'L': { title: "Lovers", emoji: "❤️", desc: "Sparks that burn brighter than the stars in the midnight sky.", color: "text-red-400", glow: "shadow-red-500/50" },
  'A': { title: "Attraction", emoji: "⚡", desc: "Magnetic energy that pulls your souls together irresistibly.", color: "text-yellow-400", glow: "shadow-yellow-500/50" },
  'M': { title: "Marriage", emoji: "💍", desc: "A sacred journey for two, bound by an eternal ring of light.", color: "text-pink-400", glow: "shadow-pink-500/50" },
  'E': { title: "Enemies", emoji: "⚔️", desc: "A fierce clash of two strong personalities, destined for friction.", color: "text-orange-400", glow: "shadow-orange-500/50" },
  'S': { title: "Siblings", emoji: "🏠", desc: "A protective, deep-rooted love that always feels like home.", color: "text-purple-400", glow: "shadow-purple-500/50" }
};

export default function App() {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isAnyTyping, setIsAnyTyping] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (name1 || name2) {
      setIsAnyTyping(true);
      const timer = setTimeout(() => setIsAnyTyping(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [name1, name2]);

  const calculate = () => {
    if (!name1.trim() || !name2.trim()) return;
    setIsCalculating(true);
    setResult(null); // Reset result when starting new calculation
    setTimeout(() => {
      let s1 = name1.toLowerCase().replace(/\s/g, "").split("");
      let s2 = name2.toLowerCase().replace(/\s/g, "").split("");
      for (let i = 0; i < s1.length; i++) {
        for (let j = 0; j < s2.length; j++) {
          if (s1[i] === s2[j]) {
            s1.splice(i, 1); s2.splice(j, 1);
            i--; break;
          }
        }
      }
      const count = s1.length + s2.length;
      if (count === 0) {
        setResult({ title: "Soulmates", emoji: "👯", desc: "Two parts of a single soul drifting together in the cosmos.", color: "text-pink-500", glow: "shadow-pink-500/50" });
      } else {
        let flames = ["F", "L", "A", "M", "E", "S"];
        let idx = 0;
        while (flames.length > 1) {
          idx = (idx + count - 1) % flames.length;
          flames.splice(idx, 1);
        }
        setResult(FLAMES_MAP[flames[0]]);
      }
      setIsCalculating(false);
    }, 4500);
  };

  const hasNameStarted = name1.length > 0 || name2.length > 0;
  const isConstant = !!result;
  const isWalking = (isAnyTyping || isCalculating) && !isConstant;
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-start overflow-hidden pt-4 px-4 pb-20 select-none font-outfit bg-[#ffeef2]">
      {/* Romantic Background */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-300 via-rose-300 to-rose-400 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay" />

        {/* Floating Hearts Background */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/40"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              scale: Math.random() * 0.5 + 0.5,
              opacity: 0
            }}
            animate={{
              y: -100,
              x: Math.random() * window.innerWidth,
              opacity: [0, 0.8, 0],
              rotate: [0, 15, -15, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
          >
            <Heart className="fill-current w-8 h-8 md:w-16 md:h-16 blur-[1px]" />
          </motion.div>
        ))}

        {/* Soft Glow Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/30 rounded-full blur-[120px]" />
      </div>

      {/* Top Banner Context */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-50 w-full max-w-4xl flex items-center justify-between px-4 py-2 mb-4"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-white/20 border border-white/40 shadow-lg backdrop-blur-md">
            <Heart className="w-6 h-6 text-rose-600 fill-rose-600 animate-pulse" />
          </div>
          <div>
            <h3 className="text-rose-900 font-serif font-black text-lg tracking-wide">Love Oracle</h3>
            <p className="text-rose-800/70 text-[11px] font-medium tracking-wide">Discover your romantic destiny</p>
          </div>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/30 border border-white/50 hover:bg-white/50 hover:scale-105 transition-all text-xs font-bold tracking-widest text-rose-900 uppercase shadow-sm"
        >
          <Info className="w-4 h-4" />
          About Flames
        </button>

      </motion.div>

      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-rose-950/40 backdrop-blur-md"
            onClick={() => setShowInfo(false)}
          >
            <motion.div
              className="bg-white/90 backdrop-blur-xl max-w-lg p-10 rounded-[3rem] border border-white/60 shadow-[0_20px_50px_rgba(244,63,94,0.3)] relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="absolute top-0 right-0 p-6">
                <button onClick={() => setShowInfo(false)} className="text-rose-400 hover:text-rose-600 transition-colors bg-rose-50 p-2 rounded-full hover:bg-rose-100">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex justify-center mb-6">
                <Heart className="w-16 h-16 text-rose-500 fill-rose-200 animate-bounce" />
              </div>
              <h2 className="text-4xl font-serif font-black text-rose-950 italic tracking-tight mb-2 text-center">The Book of Love</h2>
              <div className="w-16 h-1 bg-rose-500 mx-auto rounded-full mb-6"></div>

              <div className="space-y-5 text-rose-900/80 leading-relaxed text-lg font-medium">
                <p>Remember the classic FLAMES game? That uncovers the magical connection between two souls. It stands for <span className="text-rose-600 font-bold">Friends</span>, <span className="text-red-500 font-bold">Lovers</span>, <span className="text-amber-500 font-bold">Attraction</span>, <span className="text-pink-600 font-bold">Marriage</span>, <span className="text-orange-500 font-bold">Enemies</span>, and <span className="text-purple-500 font-bold">Siblings</span>.</p>
                <p>Just type the names and let the magic begin ❤️</p>
              </div>

              <div className="mt-8 pt-6 border-t border-rose-200 text-center">
                <span className="text-xs font-bold tracking-[0.2em] text-rose-400 uppercase">"Trust in the magic of love."</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="relative z-20 text-center mb-0 md:-mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[3.5rem] sm:text-[7rem] md:text-[10rem] lg:text-[12rem] font-logo text-rose-500/90 tracking-wider leading-none select-none pointer-events-none py-2 sm:py-8 lg:py-10 pl-6 logo-glow custom-text-stroke"
        >
          Flames<span className="text-rose-400/50">.</span>
        </motion.h1>
      </header>

      <main className="relative z-10 w-full flex-grow flex flex-col xl:flex-row items-center justify-center gap-4 xl:gap-0 px-4">

        {/* Interaction Card */}
        <motion.div
          layout
          style={{ zIndex: 10 }}
          className="relative w-full max-w-xl bg-white/30 backdrop-blur-2xl rounded-[2.5rem] sm:rounded-[3.5rem] md:rounded-[4rem] p-5 sm:p-12 md:p-16 border border-white/50 shadow-[0_30px_60px_-15px_rgba(244,63,94,0.3)] flex flex-col items-center overflow-hidden"
        >
          {/* Background Highlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-2 bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-50" />

          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div key="form" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="w-full space-y-8 md:space-y-16" >
                <div className="space-y-3 md:space-y-8 text-center">
                  <span className="text-[10px] md:text-[11px] font-bold tracking-[0.6em] text-rose-700/60 uppercase">First Soul</span>
                  <input
                    type="text"
                    value={name1}
                    onChange={(e) => setName1(e.target.value)}
                    placeholder="Enter Name"
                    autoComplete="off"
                    spellCheck="false"
                    className="w-full bg-transparent border-b-[3px] border-white/40 py-1 md:py-4 text-2xl md:text-4xl font-serif font-black text-center focus:border-rose-500 transition-all text-rose-950 placeholder:text-rose-900/20 placeholder:font-sans focus:outline-none"
                  />
                </div>
                <div className="space-y-3 md:space-y-6 text-center">
                  <span className="text-[10px] md:text-[11px] font-bold tracking-[0.6em] text-rose-700/60 uppercase">Second Soul</span>

                  <input
                    type="text"
                    value={name2}
                    onChange={(e) => setName2(e.target.value)}
                    placeholder="Enter Name"
                    autoComplete="off"
                    spellCheck="false"
                    className="w-full bg-transparent border-b-[3px] border-white/40 py-1 md:py-4 text-2xl md:text-4xl font-serif font-black text-center focus:border-rose-500 transition-all text-rose-950 placeholder:text-rose-900/20 placeholder:font-sans focus:outline-none"
                  />
                </div>
                <button
                  onClick={calculate}
                  disabled={!name1.trim() || !name2.trim() || isCalculating}
                  className={cn(
                    "w-full py-5 md:py-8 rounded-full font-black text-base md:text-xl tracking-[0.3em] transition-all relative overflow-hidden group shadow-xl",
                    "bg-gradient-to-r from-rose-500 to-pink-600 text-white",
                    "hover:scale-[1.03] active:scale-95 disabled:opacity-50"
                  )}
                >
                  <div className="relative z-10 flex items-center justify-center gap-4 md:gap-6">
                    {isCalculating ? (
                      <>
                        <RefreshCw className="animate-spin w-5 h-5 md:w-6 md:h-6" />
                        <span className="text-xs md:text-base">CONSULTING STARS...</span>
                      </>
                    ) : (
                      <>
                        <Heart className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                        <span className="text-xs md:text-base">REVEAL LOVE</span>
                      </>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </button>
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6 md:space-y-12" >
                <div className="relative inline-block">
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className={cn("absolute inset-0 blur-[40px] md:blur-[60px] rounded-full", result.glow)}
                  />
                  <div className="text-[5rem] md:text-[10rem] mb-2 md:mb-6 drop-shadow-[0_0_40px_rgba(255,255,255,0.4)]">{result.emoji}</div>
                </div>
                <div>
                  <h2 className="text-slate-500 text-[9px] md:text-[12px] uppercase tracking-[0.8em] md:tracking-[1.5em] font-black mb-3 md:mb-8">Cosmic Alignment</h2>
                  <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={cn("text-[3rem] md:text-[8.5rem] font-script leading-none px-4", result.color)}>
                    {result.title}
                  </motion.p>
                </div>
                <p className="text-rose-800/80 text-base md:text-xl font-medium italic max-w-lg mx-auto leading-relaxed border-l-4 border-rose-400 pl-4 md:pl-6">"{result.desc}"</p>
                <div className="pt-4 md:pt-10">
                  <button
                    onClick={() => { setResult(null); setName1(''); setName2(''); }}
                    className="text-white font-bold text-[9px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em] bg-rose-400/50 px-5 md:px-8 py-2 md:py-3 rounded-full border border-rose-300 hover:bg-rose-500 transition-all shadow-lg"
                  >
                    TRY ANOTHER PAIR
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Mobile/Tablet Characters Container */}
        <div className="flex flex-row items-end justify-center w-full xl:absolute xl:inset-0 xl:pointer-events-none xl:overflow-visible h-[420px] sm:h-[480px] xl:h-auto -mt-6 sm:-mt-4 xl:mt-0" style={{ zIndex: 5 }}>
          {/* CHARACTER: MAN */}
          <motion.div
            animate={{
              x: windowWidth >= 1280
                ? (isConstant ? -350 : isCalculating ? [-430, -445, -415, -430] : hasNameStarted ? -420 : -800)
                : (isConstant ? (windowWidth < 640 ? -60 : -120) : isCalculating ? (windowWidth < 640 ? [-65, -75, -55, -65] : [-125, -135, -115, -125]) : hasNameStarted ? (windowWidth < 640 ? -65 : -120) : -140),
              y: windowWidth >= 1280
                ? (isWalking ? [0, -15, 0] : 0)
                : (isWalking ? [0, -10, 0] : 0),
              opacity: hasNameStarted ? 1 : 0.6,
              scale: windowWidth >= 1280 ? 1 : (windowWidth < 640 ? 1.1 : 0.85)
            }}
            transition={{
              x: isCalculating ? { repeat: Infinity, duration: 0.8, ease: "linear" } : { duration: windowWidth >= 1280 ? 5 : 1.5, ease: "easeInOut" },
              y: { repeat: isWalking ? Infinity : 0, duration: 0.8 }
            }}
            className="flex flex-col items-center xl:absolute xl:bottom-[-40px] xl:left-1/2 xl:-translate-x-full"
          >
            <div className="relative">
              <img
                src="/real_boy.jpg" alt="Man" className="h-[380px] sm:h-[520px] xl:h-[600px] w-auto object-contain"
                style={{
                  transform: 'scaleX(-1)',
                  maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 95%), linear-gradient(to bottom, black 98%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 95%), linear-gradient(to bottom, black 98%, transparent 90%)',
                  maskComposite: 'intersect', WebkitMaskComposite: 'source-in'
                }}
              />
              {name1.length > 0 && (
                <div className={cn(
                  "absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-black uppercase italic shadow-xl transition-all duration-500",
                  windowWidth >= 1280
                    ? "bottom-12 px-10 py-4 glass-card rounded-3xl text-[16px] text-white border-pink-500/40 border-2 bg-slate-950/90 tracking-[0.4em]"
                    : windowWidth < 640
                      ? "bottom-8 px-4 py-1.5 bg-slate-900/90 rounded-full text-[10px] text-white tracking-widest"
                      : "bottom-6 px-6 py-2 bg-slate-900/90 rounded-full text-xs text-white tracking-[0.2em]"
                )}>
                  {name1}
                </div>
              )}
            </div>
          </motion.div>

          {/* CHARACTER: WOMAN */}
          <motion.div
            animate={{
              x: windowWidth >= 1280
                ? (isConstant ? 350 : isCalculating ? [430, 445, 415, 430] : hasNameStarted ? 420 : 800)
                : (isConstant ? (windowWidth < 640 ? 60 : 120) : isCalculating ? (windowWidth < 640 ? [65, 75, 55, 65] : [125, 135, 115, 125]) : hasNameStarted ? (windowWidth < 640 ? 65 : 120) : 140),
              y: windowWidth >= 1280
                ? (isWalking ? [0, -15, 0] : 0)
                : (isWalking ? [0, -10, 0] : 0),
              opacity: hasNameStarted ? 1 : 0.6,
              scale: windowWidth >= 1280 ? 1 : (windowWidth < 640 ? 1.1 : 0.85)
            }}
            transition={{
              x: isCalculating ? { repeat: Infinity, duration: 0.8, ease: "linear" } : { duration: windowWidth >= 1280 ? 5 : 1.5, ease: "easeInOut" },
              y: { repeat: isWalking ? Infinity : 0, duration: 0.8, delay: 0.1 }
            }}
            className="flex flex-col items-center xl:absolute xl:bottom-[-40px] xl:left-1/2 xl:translate-x-0"
          >
            <div className="relative">
              <img
                src="/real_girl.jpg" alt="Woman" className="h-[380px] sm:h-[520px] xl:h-[600px] w-auto object-contain"
                style={{
                  maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 95%), linear-gradient(to bottom, black 98%, transparent 90%)',
                  WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 95%), linear-gradient(to bottom, black 98%, transparent 90%)',
                  maskComposite: 'intersect', WebkitMaskComposite: 'source-in'
                }}
              />
              {name2.length > 0 && (
                <div className={cn(
                  "absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-black uppercase italic shadow-xl transition-all duration-500",
                  windowWidth >= 1280
                    ? "bottom-12 px-10 py-4 glass-card rounded-3xl text-[16px] text-white border-violet-500/40 border-2 bg-slate-950/90 tracking-[0.4em]"
                    : windowWidth < 640
                      ? "bottom-8 px-4 py-1.5 bg-slate-900/90 rounded-full text-[10px] text-white tracking-widest"
                      : "bottom-6 px-6 py-2 bg-slate-900/90 rounded-full text-xs text-white tracking-[0.2em]"
                )}>
                  {name2}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="mt-auto py-4 md:py-8 text-rose-900/30 text-[8px] md:text-[10px] tracking-[0.8em] md:tracking-[1em] font-bold uppercase">
        Love Algorithm v8.0
      </footer>
    </div >
  );
}
