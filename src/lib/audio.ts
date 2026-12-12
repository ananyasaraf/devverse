// Procedural WebAudio: no asset files needed. Starts only after a user gesture.
let ctx: AudioContext | null = null, eng: OscillatorNode, engGain: GainNode, amb: GainNode, master: GainNode;
export const audio = {
  init() {
    if (ctx || typeof window === 'undefined') return;
    try {
      ctx = new AudioContext(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      eng = ctx.createOscillator(); eng.type = 'sawtooth'; eng.frequency.value = 50; engGain = ctx.createGain(); engGain.gain.value = 0;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300; eng.connect(lp).connect(engGain).connect(master); eng.start();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = ctx.createBufferSource(); n.buffer = buf; n.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'lowpass'; bp.frequency.value = 500;
      amb = ctx.createGain(); amb.gain.value = 0.04; n.connect(bp).connect(amb).connect(master); n.start();
    } catch { ctx = null; }
  },
  update(speed: number, on: boolean, braking: boolean) {
    if (!ctx) return; const t = ctx.currentTime;
    master.gain.setTargetAtTime(on ? 0.5 : 0, t, 0.1);
    eng.frequency.setTargetAtTime(45 + speed * 90, t, 0.08);
    engGain.gain.setTargetAtTime(0.06 + speed * 0.12 + (braking && speed > 0.3 ? 0.05 : 0), t, 0.1);
  },
  blip(freq = 660, dur = 0.12) {
    if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.3, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(master); o.start(); o.stop(ctx.currentTime + dur);
  },
};
