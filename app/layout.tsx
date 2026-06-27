import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Xcellence IA — Programme scolaire personnalisé',
  description: 'Générateur IA de programmes de travail pour coaching scolaire haut de gamme.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
