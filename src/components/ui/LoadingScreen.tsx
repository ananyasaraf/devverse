'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
const MSGS = ['Raising the islands…', 'Pouring the water…', 'Paving the roads…', 'Warming up the engine…'];
export default function LoadingScreen() {
  const loaded = useStore(s => s.loaded); const [pct, setPct] = useState(0); const [gone, setGone] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setPct(p => loaded ? Math.min(100, p + 8) : Math.min(90, p + (90 - p) * 0.06 + 0.3)), 50);
    return () => clearInterval(id);
  }, [loaded]);
  useEffect(() => { if (pct >= 100) { const t = setTimeout(() => setGone(true), 300); return () => clearTimeout(t); } }, [pct]);
  return <AnimatePresence>{!gone && <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#10202b]" role="status" aria-live="polite">
    <h1 className="font-display text-5xl font-bold">DEVVERSE</h1>
    <div className="mt-8 h-2 w-64 overflow-hidden rounded-full bg-white/15"><div className="h-full bg-[#ffd166]" style={{ width: `${pct}%` }} /></div>
    <p className="mt-3 tabular-nums">{Math.round(pct)}%</p><p className="mt-1 text-sm opacity-70">{MSGS[Math.min(3, Math.floor(pct / 26))]}</p>
  </motion.div>}</AnimatePresence>;
}
