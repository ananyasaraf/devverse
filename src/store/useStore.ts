import { create } from 'zustand';
export type Panel = null | 'about' | 'skills' | 'projects' | 'experience' | 'contact' | 'settings';
interface S {
  started: boolean; panel: Panel; location: string; prompt: string | null; sound: boolean; quality: 'low' | 'high'; resetTick: number; loaded: boolean; next: string; progress: number; project: number;
  input: { f: number; s: number; brake: boolean; boost: boolean }; interactTick: number;
  set: (p: Partial<S>) => void;
}
export const useStore = create<S>(set => ({
  started: false, panel: null, location: 'The Road', prompt: null, sound: false, quality: 'high', resetTick: 0, loaded: false, next: '', progress: 0, project: 0,
  input: { f: 0, s: 0, brake: false, boost: false }, interactTick: 0, set: p => set(p),
}));
