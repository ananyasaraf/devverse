import { portfolio as p } from '@/data/portfolio';
export default function Fallback({ onRetry }: { onRetry?: () => void }) {
  return <main className="h-full overflow-auto bg-[#fffaf0] p-6 text-[#10202b]"><div className="mx-auto max-w-3xl space-y-8">
    <header><h1 className="font-display text-5xl font-bold">{p.name}</h1><p>{p.title}</p><p className="mt-2">{p.intro}</p>
      {onRetry && <button onClick={onRetry} className="mt-3 rounded bg-[#10202b] px-3 py-1 text-white">Try the 3D world again</button>}</header>
    <section><h2 className="text-2xl font-bold">About</h2><p>{p.about}</p><p>Goals: {p.goals}</p></section>
    <section><h2 className="text-2xl font-bold">Skills</h2>{Object.entries(p.skills).map(([k, v]) => <p key={k}><b>{k}:</b> {v.join(', ')}</p>)}</section>
    <section><h2 className="text-2xl font-bold">Projects</h2>{p.projects.map(x => <article key={x.title} className="mb-4"><h3 className="font-semibold">{x.title}</h3><p>{x.description}</p><p className="text-sm">{x.tech.join(', ')}</p><a className="underline" href={x.github}>Repository</a> · <a className="underline" href={x.demo}>Live demo</a></article>)}</section>
    <section><h2 className="text-2xl font-bold">Experience & education</h2><ul>{p.experience.map(x => <li key={x.what}>{x.kind}: {x.what} ({x.when})</li>)}</ul></section>
    <section><h2 className="text-2xl font-bold">Contact</h2><a className="underline" href={`mailto:${p.email}`}>{p.email}</a> · <a className="underline" href={p.github}>GitHub</a> · <a className="underline" href={p.linkedin}>LinkedIn</a> · <a className="underline" href={p.resume}>Resume</a></section>
  </div></main>;
}
