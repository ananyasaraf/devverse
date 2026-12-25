'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings, Maximize, RotateCcw, Volume2, VolumeX, Github, Linkedin, Mail, FileDown, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { portfolio as p } from '@/data/portfolio';
import { audio } from '@/lib/audio';
import { STOPS, ROAD_START, ROAD_END } from '@/lib/layout';

const btn = 'rounded-lg bg-black/50 p-2 backdrop-blur hover:bg-black/70';

export function Welcome() {
  const started = useStore(s => s.started); const set = useStore(s => s.set);
  return <AnimatePresence>{!started && <motion.div exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex items-center justify-center bg-[#10202b]/85 p-6">
    <div className="max-w-xl text-center">
      <h1 className="font-display text-6xl font-bold tracking-tight">DEVVERSE</h1>
      <p className="mt-2 text-lg text-[#ffd166]">Explore My Digital Universe.</p>
      <p className="mt-6 text-xl">{p.name}</p><p className="opacity-80">{p.title}</p><p className="mt-2 opacity-80">{p.intro}</p>
      <button onClick={() => { audio.init(); audio.blip(880); set({ started: true, sound: true }); }} className="mt-8 rounded-full bg-[#ffd166] px-8 py-3 font-semibold text-[#10202b] hover:scale-105 transition">Start exploring</button>
      <p className="mt-6 text-sm opacity-70">Desktop: WASD / arrows to drive, Space brake, Shift boost, E interact, R reset.<br />Mobile: use the on-screen joystick and buttons.</p>
    </div></motion.div>}</AnimatePresence>;
}

export function HUD() {
  const { location, prompt, sound, set, started, interactTick, next, progress } = useStore();
  if (!started) return null;
  return <>
    <div className="absolute left-3 top-3 z-10 rounded-lg bg-black/50 px-3 py-2 backdrop-blur">{location}</div>
    <div className="absolute left-3 top-14 z-10 w-60 rounded-lg bg-black/50 p-2 text-xs backdrop-blur" aria-live="polite">
      <p className="mb-2">Next stop: {next}</p>
      <div className="relative h-1.5 rounded bg-white/20">{STOPS.map(st => <span key={st.id} title={st.name} className="absolute top-1/2 h-3 w-1 -translate-y-1/2 rounded bg-[#ffd166]" style={{ left: `${(ROAD_START - st.roadZ) / (ROAD_START - ROAD_END) * 100}%` }} />)}
        <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef476f]" style={{ left: `${progress * 100}%` }} /></div></div>
    <div className="absolute right-3 top-3 z-10 flex gap-2">
      <button aria-label={sound ? 'Mute sound' : 'Enable sound'} className={btn} onClick={() => { audio.init(); audio.blip(sound ? 330 : 880); set({ sound: !sound }); }}>{sound ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
      <button aria-label="Settings" className={btn} onClick={() => set({ panel: 'settings' })}><Settings size={18} /></button>
      <button aria-label="Toggle fullscreen" className={btn} onClick={() => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()}><Maximize size={18} /></button>
      <button aria-label="Reset vehicle" className={btn} onClick={() => set({ resetTick: useStore.getState().resetTick + 1 })}><RotateCcw size={18} /></button>
    </div>
    {prompt && <button onClick={() => set({ interactTick: interactTick + 1 })} className="absolute bottom-40 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#ffd166] px-5 py-2 font-semibold text-[#10202b] md:bottom-10">{prompt}</button>}
    <div className="absolute bottom-3 left-3 z-10 hidden text-xs opacity-70 md:block">WASD drive · Space brake · Shift boost · E interact · R reset · Wheel zoom</div>
  </>;
}

export function MobileControls() {
  const set = useStore(s => s.set); const [knob, setKnob] = useState({ x: 0, y: 0 });
  const started = useStore(s => s.started); if (!started) return null;
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect(); const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width / 2))); const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (r.height / 2)));
    setKnob({ x, y }); const cur = useStore.getState().input; set({ input: { ...cur, s: x, f: -y } });
  };
  const end = () => { setKnob({ x: 0, y: 0 }); set({ input: { ...useStore.getState().input, s: 0, f: 0 } }); };
  const hold = (k: 'brake' | 'boost') => ({ onPointerDown: () => set({ input: { ...useStore.getState().input, [k]: true } }), onPointerUp: () => set({ input: { ...useStore.getState().input, [k]: false } }), onPointerLeave: () => set({ input: { ...useStore.getState().input, [k]: false } }) });
  return <div className="md:hidden">
    <div onPointerDown={move} onPointerMove={move} onPointerUp={end} onPointerCancel={end} style={{ touchAction: 'none' }} className="absolute bottom-6 left-6 z-10 h-28 w-28 rounded-full bg-white/20 backdrop-blur">
      <div className="absolute h-12 w-12 rounded-full bg-white/70" style={{ left: 28 + knob.x * 28, top: 28 + knob.y * 28 }} /></div>
    <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-3">
      <button {...hold('boost')} className="h-14 w-14 rounded-full bg-[#ffd166] font-bold text-[#10202b]">Boost</button>
      <button {...hold('brake')} className="h-14 w-14 rounded-full bg-[#ef476f] font-bold">Brake</button>
    </div></div>;
}

const A = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#10202b] px-3 py-2 text-white hover:bg-[#1d3a4d]">{children}</a>;

function Contact() {
  const [sent, setSent] = useState(false);
  return <div className="space-y-4">
    <div className="flex flex-wrap gap-2"><A href={p.github}><Github size={16} />GitHub</A><A href={p.linkedin}><Linkedin size={16} />LinkedIn</A><A href={`mailto:${p.email}`}><Mail size={16} />{p.email}</A><a className='inline-flex items-center gap-2 rounded-lg bg-[#10202b] px-3 py-2 text-white hover:bg-[#1d3a4d]' href="/Resume_Ananya.pdf" download="Resume_Ananya.pdf">Resume</a></div>
    <form onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); window.location.href = `mailto:${p.email}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(String(f.get('msg')))}`; setSent(true); }} className="space-y-2">
      <input name="name" required placeholder="Your name" aria-label="Your name" className="w-full rounded border p-2" />
      <textarea name="msg" required placeholder="Message" aria-label="Message" rows={4} className="w-full rounded border p-2" />
      <button className="rounded-lg bg-[#ef476f] px-4 py-2 font-semibold text-white">Send message</button>
      {sent && <p className="text-sm">Your email app should open with the message ready to send.</p>}
    </form></div>;
}

function Projects() {
  const i = useStore(s => s.project); const setI = (n: number) => useStore.getState().set({ project: n }); const pr = p.projects[i];
  return <div><div className="mb-3 flex flex-wrap gap-2">{p.projects.map((x, n) => <button key={n} onClick={() => setI(n)} className={`rounded px-3 py-1 text-sm ${n === i ? 'bg-[#ef476f] text-white' : 'bg-black/10'}`}>{x.title}</button>)}</div>
    {/* <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-[#ef476f] to-[#ffd166] text-white">{pr.image ? <img src={pr.image} alt={pr.title} className="h-full w-full rounded-lg object-cover" /> : 'Project image'}</div> */}
    <p>{pr.description}</p><ul className="my-3 list-disc pl-5">{pr.features.map(f => <li key={f}>{f}</li>)}</ul>
    <p className="mb-3 text-sm">Stack: {pr.tech.join(', ')}</p><div className="flex gap-2"><A href={pr.github}><Github size={16} />Repository</A></div></div>;
}

function Settings_() {
  const { sound, quality, set } = useStore();
  return <div className="space-y-3">
    <label className="flex justify-between">Sound<input type="checkbox" checked={sound} onChange={e => { audio.init(); set({ sound: e.target.checked }); }} /></label>
    <label className="flex justify-between">Graphics quality<select value={quality} onChange={e => set({ quality: e.target.value as 'low' | 'high' })} className="rounded border p-1"><option value="high">High</option><option value="low">Low (faster)</option></select></label>
    <button className="rounded bg-[#10202b] px-3 py-2 text-white" onClick={() => set({ resetTick: useStore.getState().resetTick + 1, panel: null })}>Reset vehicle</button></div>;
}

export function Modal() {
  const { panel, set } = useStore();
  const titles: Record<string, string> = { about: 'About me', skills: 'Skills', projects: 'Projects', experience: 'Experience & education', contact: 'Contact', settings: 'Settings' };
  const body = () => {
    switch (panel) {
      case 'about': return <div className="space-y-3"><p>{p.about}</p><p><b>Interests:</b> {p.interests.join(', ')}</p><p><b>Goals:</b> {p.goals}</p></div>;
      case 'skills': return <div className="grid gap-3 sm:grid-cols-2">{Object.entries(p.skills).map(([k, v]) => <div key={k}><h3 className="font-semibold">{k}</h3><p className="text-sm">{v.join(' · ')}</p></div>)}</div>;
      case 'projects': return <Projects />;
      case 'experience': return <ol className="space-y-3 border-l-2 border-[#06d6a0] pl-4">{p.experience.map(x => <li key={x.what}><span className="text-sm opacity-70">{x.kind}, {x.when}</span><br />{x.what}</li>)}</ol>;
      case 'contact': return <Contact />;
      case 'settings': return <Settings_ />;
    }
  };
  return <AnimatePresence>{panel && <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 p-4" onClick={() => set({ panel: null })}>
    <div role="dialog" aria-modal="true" aria-label={titles[panel]} onClick={e => e.stopPropagation()} className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl bg-[#fffaf0] p-6 text-[#10202b] shadow-2xl">
      <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-3xl font-bold">{titles[panel]}</h2><button autoFocus aria-label="Close" onClick={() => set({ panel: null })} className="rounded p-1 hover:bg-black/10"><X /></button></div>{body()}</div></motion.div>}</AnimatePresence>;
}
