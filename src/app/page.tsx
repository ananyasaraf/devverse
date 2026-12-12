'use client';
import dynamic from 'next/dynamic';
import { Component, useEffect, useState, ReactNode } from 'react';
import { Welcome, HUD, Modal, MobileControls } from '@/components/ui/UI';
import LoadingScreen from '@/components/ui/LoadingScreen';
import Fallback from '@/components/Fallback';
import { useStore } from '@/store/useStore';

const World = dynamic(() => import('@/components/world/World'), { ssr: false, loading: () => <div className="grid h-full place-items-center">Loading world…</div> });

class Boundary extends Component<{ children: ReactNode; fb: ReactNode }, { err: boolean }> {
  state = { err: false }; static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? this.props.fb : this.props.children; }
}

export default function Page() {
  const [ok, setOk] = useState<boolean | null>(null); const [plain, setPlain] = useState(false);
  useEffect(() => {
    try { const c = document.createElement('canvas'); setOk(!!(c.getContext('webgl2') || c.getContext('webgl'))); } catch { setOk(false); }
    if (window.matchMedia('(max-width:768px)').matches) useStore.getState().set({ quality: 'low' });
  }, []);
  useEffect(() => { document.body.classList.toggle('scroll', plain || ok === false); }, [plain, ok]);
  if (ok === null) return null;
  if (!ok || plain) return <Fallback onRetry={ok ? () => setPlain(false) : undefined} />;
  return <Boundary fb={<Fallback />}><div className="relative h-full w-full"><World /><LoadingScreen /><Welcome /><HUD /><MobileControls /><Modal />
    <button onClick={() => setPlain(true)} className="absolute bottom-3 right-3 z-10 hidden rounded bg-black/50 px-2 py-1 text-xs md:block">Plain version</button></div></Boundary>;
} 
