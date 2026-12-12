import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'DEVVERSE – Explore My Digital Universe', description: 'An interactive 3D developer portfolio.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
