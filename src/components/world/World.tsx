'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sky, Text, Cloud, Sparkles } from '@react-three/drei';
import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { portfolio } from '@/data/portfolio';
import { audio } from '@/lib/audio';
import { cx, dcx, rnd, ISLANDS, STOPS, PROJ, SPAWN, ROAD_START, ROAD_END, ROAD_HALF, BOUND_X } from '@/lib/layout';

const carPos = new THREE.Vector3();
const PROJ_COLORS = ['#ffd166', '#8e7dff', '#06d6a0', '#f4a261'];

function ribbon(w0: number, w1: number, y: number) {
  const pos: number[] = [], idx: number[] = []; let n = 0;
  for (let z = ROAD_START; z != ROAD_END; z -= 2) { const d = dcx(z), l = Math.hypot(d, 1), nx = 1 / l, nz = -d / l, c = cx(z); pos.push(c + nx * w0, y, z + nz * w0, c + nx * w1, y, z + nz * w1); n++; }
  for (let i = 0; i < n - 1; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function Strip({ a, b, y, color, po }: { a: number; b: number; y: number; color: string; po: number }) {
  const g = useMemo(() => ribbon(a, b, y), [a, b, y]); useEffect(() => () => g.dispose(), [g]);
  return <mesh geometry={g} receiveShadow><meshStandardMaterial color={color} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={po} polygonOffsetUnits={po} /></mesh>;
}

function Road() {
  const dash = useRef<THREE.InstancedMesh>(null); const N = 60;
  useEffect(() => {
    const m = dash.current; if (!m) return;
    const o = new THREE.Object3D();
    for (let k = 0; k < N; k++) {
      const z = ROAD_START - k * 8;
      o.position.set(cx(z), 0.5, z);
      o.rotation.set(0, Math.atan(dcx(z)), 0);
      o.scale.set(0.5, 0.1, 4);
      o.updateMatrix();
      m.setMatrixAt(k, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, []);
  return <>
    <Strip a={-ROAD_HALF - 1.8} b={ROAD_HALF + 1.8} y={0.15} color="#9a8f7a" po={-1} />
    <Strip a={-ROAD_HALF} b={ROAD_HALF} y={0.3} color="#30343d" po={-2} />
    <Strip a={-ROAD_HALF + 0.3} b={-ROAD_HALF + 0.55} y={0.45} color="#f2f2f2" po={-3} />
    <Strip a={ROAD_HALF - 0.55} b={ROAD_HALF - 0.3} y={0.45} color="#f2f2f2" po={-3} />
    <instancedMesh ref={dash} frustumCulled={false} args={[undefined, undefined, N]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.5} />
    </instancedMesh>
  </>;
}

function Scenery() {
  const T = 170, trunk = useRef<THREE.InstancedMesh>(null), leaf = useRef<THREE.InstancedMesh>(null), L = 17, pole = useRef<THREE.InstancedMesh>(null), lamp = useRef<THREE.InstancedMesh>(null);
  useEffect(() => { const o = new THREE.Object3D();
    for (let i = 0; i < T; i++) { const z = ROAD_END + 10 + rnd(i + 1) * (ROAD_START - ROAD_END), x = cx(z) + (rnd(i + 9) < 0.5 ? -1 : 1) * (32 + rnd(i + 5) * 70), s = 0.8 + rnd(i + 3) * 1.2;
      o.rotation.set(0, 0, 0); o.position.set(x, 1 * s, z); o.scale.set(s, s, s); o.updateMatrix(); trunk.current?.setMatrixAt(i, o.matrix);
      o.position.set(x, 4 * s, z); o.updateMatrix(); leaf.current?.setMatrixAt(i, o.matrix); }
    for (let i = 0; i < L; i++) { const z = ROAD_START - i * 28, x = cx(z) + 8.5; o.scale.set(1, 1, 1); o.position.set(x, 3, z); o.updateMatrix(); pole.current?.setMatrixAt(i, o.matrix); o.position.set(x, 6.1, z); o.updateMatrix(); lamp.current?.setMatrixAt(i, o.matrix); }
    [trunk, leaf, pole, lamp].forEach(r => { if (r.current) r.current.instanceMatrix.needsUpdate = true; }); }, []);
  const mountains = useMemo(() => Array.from({ length: 18 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (120 + rnd(i + 2) * 60), z: ROAD_END - 40 + rnd(i + 4) * 520, r: 45 + rnd(i + 6) * 40, h: 55 + rnd(i + 8) * 70 })), []);
  return <>
    <instancedMesh ref={trunk} frustumCulled={false} args={[undefined, undefined, T]} castShadow><cylinderGeometry args={[0.35, 0.45, 2, 6]} /><meshStandardMaterial color="#6b4f3a" /></instancedMesh>
    <instancedMesh ref={leaf} frustumCulled={false} args={[undefined, undefined, T]} castShadow><coneGeometry args={[2, 5, 7]} /><meshStandardMaterial color="#2f8f5b" flatShading /></instancedMesh>
    <instancedMesh ref={pole} frustumCulled={false} args={[undefined, undefined, L]}><cylinderGeometry args={[0.12, 0.15, 6, 6]} /><meshStandardMaterial color="#555" /></instancedMesh>
    <instancedMesh ref={lamp} frustumCulled={false} args={[undefined, undefined, L]}><sphereGeometry args={[0.45, 8, 8]} /><meshStandardMaterial color="#fff6c8" emissive="#ffe9a0" emissiveIntensity={1.5} /></instancedMesh>
    {mountains.map((m, i) => <mesh key={i} position={[m.x, m.h / 2 - 2, m.z]}><coneGeometry args={[m.r, m.h, 6]} /><meshStandardMaterial color={i % 3 ? '#7f8ea3' : '#93a3b8'} flatShading /></mesh>)}
  </>;
}

type Drive = React.MutableRefObject<{ v: number; steer: number; brake: boolean }>;

function CarModel({ color, drive, truck = false }: { color: string; drive: Drive; truck?: boolean }) {
  const wheels = useRef<(THREE.Group | null)[]>([]);
  const angle = useRef(0);
  const tailMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ff2d2d', emissive: '#ff2d2d', emissiveIntensity: 0.6 }), []);
  useFrame((_, dt) => {
    const d = drive.current;
    angle.current += (d.v * Math.min(dt, 0.05)) / 0.5;
    wheels.current.forEach((w, i) => {
      if (!w) return;
      w.rotation.y = i < 2 ? d.steer * 0.45 : 0;   // front wheels steer
      w.children[0].rotation.x = angle.current;     // all wheels spin
    });
    tailMat.emissiveIntensity = d.brake ? 3 : 0.6;  // brake lights
  });
  const paint = { color, metalness: 0.5, roughness: 0.35 };
  const glass = { color: '#1c2a3a', metalness: 0.9, roughness: 0.1 };
  const W: [number, number][] = [[-1, 1.35], [1, 1.35], [-1, -1.35], [1, -1.35]];
  return <group>
    <mesh castShadow position={[0, 0.45, 0]}><boxGeometry args={[1.9, 0.6, 4.2]} /><meshStandardMaterial {...paint} /></mesh>
    {truck ? <>
      <mesh castShadow position={[0, 1.0, 1.0]}><boxGeometry args={[1.62, 0.5, 1.4]} /><meshStandardMaterial {...glass} /></mesh>
      <mesh castShadow position={[0, 1.27, 1.0]}><boxGeometry args={[1.66, 0.08, 1.5]} /><meshStandardMaterial {...paint} /></mesh>
      <mesh castShadow position={[0, 1.3, -1.0]}><boxGeometry args={[2.0, 1.7, 2.4]} /><meshStandardMaterial color="#e8eaee" roughness={0.6} /></mesh>
    </> : <>
      <mesh castShadow position={[0, 0.98, -0.2]}><boxGeometry args={[1.62, 0.5, 2.0]} /><meshStandardMaterial {...glass} /></mesh>
      <mesh castShadow position={[0, 1.27, -0.2]}><boxGeometry args={[1.66, 0.08, 1.7]} /><meshStandardMaterial {...paint} /></mesh>
    </>}
    {[2.15, -2.15].map(z => <mesh key={z} position={[0, 0.25, z]}><boxGeometry args={[1.95, 0.22, 0.18]} /><meshStandardMaterial color="#22262e" /></mesh>)}
    {[-0.65, 0.65].map(x => <group key={x}>
      <mesh position={[x, 0.55, 2.12]}><boxGeometry args={[0.4, 0.16, 0.06]} /><meshStandardMaterial color="#fff7d6" emissive="#fff7d6" emissiveIntensity={2} /></mesh>
      <mesh position={[x, 0.55, -2.12]}><boxGeometry args={[0.45, 0.14, 0.06]} /><primitive object={tailMat} attach="material" /></mesh>
    </group>)}
    {W.map(([s, z], i) => <group key={i} ref={el => { wheels.current[i] = el; }} position={[s * 1.0, 0, z]}>
      <group>
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.5, 0.5, 0.32, 16]} /><meshStandardMaterial color="#15171c" roughness={0.9} /></mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.28, 0.28, 0.34, 10]} /><meshStandardMaterial color="#c9ced6" metalness={0.8} roughness={0.3} /></mesh>
        <mesh><boxGeometry args={[0.35, 0.5, 0.08]} /><meshStandardMaterial color="#8d949e" metalness={0.8} /></mesh>
      </group>
    </group>)}
  </group>;
}

const TRAFFIC = [
  { c: '#ef476f', s: 5, t: false }, { c: '#ffd166', s: 7, t: false }, { c: '#06d6a0', s: 8.5, t: false },
  { c: '#8e7dff', s: 6, t: true }, { c: '#f4a261', s: 9.5, t: false }, { c: '#4cc9f0', s: 7.5, t: true },
];
function TrafficCar({ i, c, s, truck }: { i: number; c: string; s: number; truck: boolean }) {
  const g = useRef<THREE.Group>(null);
  const drive = useRef({ v: s, steer: 0, brake: false });
  useFrame(({ clock }) => {
    if (!g.current) return;
    const span = ROAD_START - ROAD_END, dir = i % 2 ? 1 : -1;
    const t = (clock.elapsedTime * s + i * 70) % span, z = dir < 0 ? ROAD_START - t : ROAD_END + t;
    g.current.position.set(cx(z) + (dir < 0 ? -2.5 : 2.5), 0.85, z);
    g.current.rotation.y = Math.atan2(dcx(z) * dir, dir);
  });
  return <group ref={g}><CarModel color={c} drive={drive} truck={truck} /></group>;
}

function Stops() {
  const spin = useRef<THREE.Group>(null);
  // useFrame((_, d) => { if (spin.current) spin.current.rotation.y += d * 0.6; });
  const so = { outlineWidth: 0.1, outlineColor: '#10202b', anchorX: 'center' as const };
  return <>
    {ISLANDS.map(i => <group key={i.id}>
      {i.id !== 'welcome' && (() => { const rx = cx(i.roadZ), dx = i.pos[0] - rx, len = Math.abs(dx) - 10; const a = Math.atan2(dx, 0);
        return <mesh receiveShadow position={[rx + Math.sign(dx) * (4.5 + len / 2), 0.1, i.roadZ]} rotation={[0, a, 0]}><boxGeometry args={[5, 0.1, len]} /><meshStandardMaterial color="#30343d" /></mesh>; })()}
      {i.id !== 'projects' && i.id !== 'welcome' && <group position={[i.pos[0], 0, i.pos[1]]}>
        <mesh receiveShadow position={[0, 0.1, 0]}><cylinderGeometry args={[12, 12, 0.2, 24]} /><meshStandardMaterial color={i.color} /></mesh>
        <group ref={i.id === 'skills' ? spin : undefined}>
          <mesh castShadow position={[0, i.h / 2, 0]}><boxGeometry args={[8, i.h, 8]} /><meshStandardMaterial color="#fffaf0" emissive={i.color} emissiveIntensity={0.3} flatShading /></mesh>
          <mesh castShadow position={[0, i.h + 1, 0]}><boxGeometry args={[5, 2, 5]} /><meshStandardMaterial color={i.color} emissive={i.color} emissiveIntensity={0.6} flatShading /></mesh></group>
        <Text position={[0, i.h + 4.5, 0]} fontSize={1.8} color="#fff" {...so}>{i.name}</Text></group>}
      {i.id !== 'welcome' && <group position={[cx(i.roadZ + 45) + 8.5, 0, i.roadZ + 45]}>
        <mesh position={[0, 2, 0]}><cylinderGeometry args={[0.12, 0.12, 4, 6]} /><meshStandardMaterial color="#555" /></mesh>
        <mesh position={[0, 4.4, 0]}><boxGeometry args={[7, 1.8, 0.2]} /><meshStandardMaterial color="#10202b" /></mesh>
        <Text position={[0, 4.4, 0.15]} fontSize={0.6} color="#ffd166" anchorX="center">{`${i.name} · 45 m ahead`}</Text></group>}
    </group>)}
    {PROJ.map(b => <group key={b.n} position={[b.x, 0, b.z]}>
      <mesh receiveShadow position={[0, 0.1, 0]}><cylinderGeometry args={[7, 7, 0.2, 20]} /><meshStandardMaterial color={PROJ_COLORS[b.n % 4]} /></mesh>
      <mesh receiveShadow position={[-9.5, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}><boxGeometry args={[3, 0.1, 6]} /><meshStandardMaterial color="#30343d" /></mesh>
      <mesh castShadow position={[0, 3, 0]}><boxGeometry args={[4, 6, 4]} /><meshStandardMaterial color="#fffaf0" flatShading /></mesh>
      <mesh castShadow position={[0, 6.8, 0]}><coneGeometry args={[3.2, 1.6, 4]} /><meshStandardMaterial color={PROJ_COLORS[b.n % 4]} emissive={PROJ_COLORS[b.n % 4]} emissiveIntensity={0.4} flatShading /></mesh>
      <Text position={[0, 8.6, 0]} fontSize={0.7} color="#fff" {...so}>{b.title}</Text></group>)}
    <group position={[cx(-22), 0, -22]}>
      {[-8, 8].map(x => <mesh key={x} castShadow position={[x, 4.5, 0]}><boxGeometry args={[1, 9, 1]} /><meshStandardMaterial color="#ffd166" /></mesh>)}
      <mesh position={[0, 9, 0]}><boxGeometry args={[17, 3.4, 0.6]} /><meshStandardMaterial color="#10202b" /></mesh>
      <Text position={[0, 9.4, 0.35]} fontSize={1.2} color="#ffd166" anchorX="center">{portfolio.name}</Text>
      <Text position={[0, 8.2, 0.35]} fontSize={0.7} color="#fff" anchorX="center">Welcome to My World. Follow the road.</Text></group>
  </>;
}

function Land() {
  return <>
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -200]}><planeGeometry args={[900, 1100]} /><meshStandardMaterial color="#7fae8a" /></mesh>
    <Road /><Scenery />{TRAFFIC.map((t, i) => <TrafficCar key={i} i={i} c={t.c} s={t.s} truck={t.t} />)}<Stops />
    <Cloud position={[0, 70, -80]} opacity={0.6} speed={0.2} /><Cloud position={[90, 75, -260]} opacity={0.5} speed={0.2} /><Cloud position={[-90, 72, -380]} opacity={0.5} speed={0.2} />
    <Sparkles count={120} scale={[160, 20, 500]} size={4} speed={0.3} position={[0, 10, -200]} />
  </>;
}

function Sun({ shadows }: { shadows: boolean }) {
  const l = useRef<THREE.DirectionalLight>(null); const target = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => { l.current?.position.set(carPos.x + 40, 60, carPos.z + 20); target.position.copy(carPos); target.updateMatrixWorld(); });
  return <><directionalLight ref={l} target={target} intensity={1.4} castShadow={shadows} shadow-mapSize={[1024, 1024]} shadow-camera-left={-70} shadow-camera-right={70} shadow-camera-top={70} shadow-camera-bottom={-70} shadow-camera-far={200} /><primitive object={target} /></>;
}

function Rig() {
  const car = useRef<THREE.Group>(null), body = useRef<THREE.Group>(null);
  const st = useRef({ v: 0, h: SPAWN.h, x: SPAWN.x, z: SPAWN.z, zoom: 1 });
  const keys = useRef<Record<string, boolean>>({}); const tick = useRef(0);
  const drive = useRef({ v: 0, steer: 0, brake: false });
  useEffect(() => {
    const dn = (e: KeyboardEvent) => { if (e.repeat) return; keys.current[e.code] = true; const S = useStore.getState();
      if (e.code === 'KeyE') S.set({ interactTick: S.interactTick + 1 }); if (e.code === 'KeyR') S.set({ resetTick: S.resetTick + 1 }); if (e.code === 'Escape') S.set({ panel: null }); };
    const up = (e: KeyboardEvent) => { keys.current[e.code] = false; };
    const wheel = (e: WheelEvent) => { st.current.zoom = THREE.MathUtils.clamp(st.current.zoom + e.deltaY * 0.001, 0.6, 1.8); };
    window.addEventListener('keydown', dn); window.addEventListener('keyup', up); window.addEventListener('wheel', wheel);
    return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up); window.removeEventListener('wheel', wheel); };
  }, []);
  const reset = useStore(s => s.resetTick);
  useEffect(() => { Object.assign(st.current, { v: 0, h: SPAWN.h, x: SPAWN.x, z: SPAWN.z }); }, [reset]);
  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05); const s = st.current, k = keys.current, S = useStore.getState(); const open = S.panel !== null || !S.started;
    const f = open ? 0 : (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + S.input.f;
    const t = open ? 0 : (k.KeyA || k.ArrowLeft ? 1 : 0) - (k.KeyD || k.ArrowRight ? 1 : 0) - S.input.s;
    const brake = k.Space || S.input.brake, boost = (k.ShiftLeft || S.input.boost) && f > 0;
    const off = Math.abs(s.x - cx(s.z)) > ROAD_HALF + 1.5;
    const max = (boost ? 26 : 15) * (off ? 0.55 : 1);
    s.v += THREE.MathUtils.clamp(f, -1, 1) * (boost ? 30 : 16) * dt;
    s.v *= brake ? Math.pow(0.02, dt) : Math.pow(f ? 0.8 : 0.3, dt); if (off) s.v *= Math.pow(0.5, dt);
    s.v = THREE.MathUtils.clamp(s.v, -max / 2, max);
    s.h += t * Math.min(1, Math.abs(s.v) / 5) * Math.sign(s.v || 1) * 2 * dt;
    s.x += Math.sin(s.h) * s.v * dt; s.z += Math.cos(s.h) * s.v * dt;
    s.x = THREE.MathUtils.clamp(s.x, -BOUND_X, BOUND_X); s.z = THREE.MathUtils.clamp(s.z, ROAD_END - 5, ROAD_START + 15);
    const hit = (x: number, z: number, r: number) => { const dx = s.x - x, dz = s.z - z, d = Math.hypot(dx, dz); if (d < r && d > 0.01) { s.x = x + dx / d * r; s.z = z + dz / d * r; s.v *= 0.6; } };
    for (const b of PROJ) hit(b.x, b.z, 3.6); for (const i of STOPS) if (i.h > 0) hit(i.pos[0], i.pos[1], 5.5);
    carPos.set(s.x, 0, s.z);
    car.current?.position.set(s.x, 0.6, s.z); if (car.current) car.current.rotation.y = s.h;
    if (body.current) { body.current.rotation.z = THREE.MathUtils.lerp(body.current.rotation.z, -t * s.v * 0.01, 0.1); body.current.rotation.x = THREE.MathUtils.lerp(body.current.rotation.x, -f * 0.05, 0.1); }
    const dist = 12 * s.zoom, target = new THREE.Vector3(s.x - Math.sin(s.h) * dist, 7 * s.zoom, s.z - Math.cos(s.h) * dist);
    state.camera.position.lerp(target, 1 - Math.pow(0.002, dt)); state.camera.lookAt(s.x + Math.sin(s.h) * 18, 2, s.z + Math.cos(s.h) * 18);
    audio.update(Math.abs(s.v) / 26, S.sound, !!brake);
    drive.current.v = s.v; drive.current.steer = t; drive.current.brake = !!brake;
    let near: typeof ISLANDS[number] | null = null; for (const i of STOPS) if (Math.hypot(s.x - i.pos[0], s.z - i.pos[1]) < 20) near = i;
    let np: typeof PROJ[number] | null = null; for (const b of PROJ) if (Math.hypot(s.x - b.x, s.z - b.z) < 13) np = b;
    const loc = np ? 'Projects Row' : near?.name ?? (off ? 'Open land' : 'The Road'), pr = np ? `Press E to view ${np.title}` : near ? near.msg : null;
    const ahead = STOPS.find(i => i.roadZ < s.z - 10), nx = ahead ? `${ahead.name} · ${Math.round((s.z - ahead.roadZ) / 5) * 5} m` : 'End of the road. Press R to restart';
    const pg = Math.round(THREE.MathUtils.clamp((ROAD_START - s.z) / (ROAD_START - ROAD_END), 0, 1) * 100) / 100;
    if (loc !== S.location || pr !== S.prompt || nx !== S.next || pg !== S.progress) S.set({ location: loc, prompt: pr, next: nx, progress: pg });
    if (S.interactTick !== tick.current) { tick.current = S.interactTick; if ((near?.panel || np) && !open) { audio.blip(); S.set({ panel: np ? 'projects' : near!.panel, ...(np ? { project: np.n } : {}) }); } }
  });
  // return <group ref={car}><group ref={body}>
  //   <mesh castShadow position={[0, 0.3, 0]}><boxGeometry args={[1.8, 0.7, 3.2]} /><meshStandardMaterial color="#ef476f" flatShading /></mesh>
  //   <mesh castShadow position={[0, 0.95, -0.2]}><boxGeometry args={[1.5, 0.6, 1.6]} /><meshStandardMaterial color="#e8f1f2" flatShading /></mesh>
  //   {[[-1, 1.1], [1, 1.1], [-1, -1.1], [1, -1.1]].map(([x, z], i) => <mesh key={i} position={[x, 0, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.5, 0.5, 0.35, 12]} /><meshStandardMaterial color="#111" /></mesh>)}
  // </group></group>;
  return <group ref={car}><group ref={body}>
  <CarModel color="#ef476f" drive={drive} />
</group></group>;
}

export default function World() {
  const q = useStore(s => s.quality);
  return <Canvas shadows={q === 'high'} dpr={q === 'high' ? [1, 2] : 1} onCreated={() => useStore.getState().set({ loaded: true })} camera={{ position: [SPAWN.x, 8, SPAWN.z + 14], fov: 55, near: 0.5, far: 900 }} gl={{ antialias: q === 'high' }}>
    <Sky sunPosition={[80, 40, 30]} /><ambientLight intensity={0.6} /><Sun shadows={q === 'high'} />
    <fog attach="fog" args={['#bfe3f2', 300, 850]} /><Land /><Rig />
  </Canvas>;
}
