import type { Panel } from '@/store/useStore';
import { portfolio } from '@/data/portfolio';
// One long winding road across open land. You drive toward -z; each portfolio section is a roadside stop.
export const ROAD_START = 40, ROAD_END = -440, ROAD_HALF = 5, BOUND_X = 95;
export const cx = (z: number) => 16 * Math.sin(z / 60);
export const dcx = (z: number) => (16 / 60) * Math.cos(z / 60);
export const rnd = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const SPAWN = { x: cx(10), z: 10, h: Math.atan2(-dcx(10), -1) };

export type Stop = { id: string; name: string; roadZ: number; pos: [number, number]; color: string; panel: Panel; msg: string; h: number; side: number };
const mk = (id: string, name: string, roadZ: number, side: number, color: string, panel: Panel, msg: string, h: number, off = 18): Stop =>
  ({ id, name, roadZ, side, pos: [cx(roadZ) + side * off, roadZ], color, panel, msg, h });
export const ISLANDS: Stop[] = [
  mk('welcome', 'Welcome', 0, 1, '#5fb49c', null, '', 0),
  mk('about', 'About Me Tower', -90, 1, '#f4a261', 'about', 'Press E to explore About Me', 22),
  mk('skills', 'Skills Lab', -170, -1, '#8e7dff', 'skills', 'Press E to discover my skills', 16),
  mk('projects', 'Projects Row', -250, 1, '#ef476f', 'projects', 'Press E to view my projects', 0),
  mk('experience', 'Experience Hall', -330, -1, '#06d6a0', 'experience', 'Press E to see experience & education', 12),
  mk('contact', 'Contact Hub', -405, 1, '#ffd166', 'contact', 'Press E to get in touch', 18),
];
export const STOPS = ISLANDS.filter(i => i.id !== 'welcome');
const pj = ISLANDS.find(i => i.id === 'projects')!;
export const PROJ = portfolio.projects.map((p, n) => { const z = pj.roadZ + (n - 1.5) * 13; return { n, title: p.title, x: cx(z) + 18, z }; });
