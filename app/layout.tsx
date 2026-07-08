import type { Metadata } from 'next';
import { Manrope, Space_Mono, Unbounded } from 'next/font/google';
import ScrollProgress from '@/components/ScrollProgress/ScrollProgress';
import './globals.css';

// Este é um projeto de fã (fan project) sobre o BTS, feito por admiração —
// sem afiliação oficial com o grupo, a HYBE ou a Big Hit Music.
// Ver também o disclaimer visível em components/ArmyMessage/ArmyMessage.tsx.

// pesos carregados = união de todos os font-weight usados nos componentes do site
const unbounded = Unbounded({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });
const manrope = Manrope({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-body' });
const spaceMono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'BTS — 7 vozes, uma força',
  description:
    'Um tributo interativo ao BTS: integrantes, discografia, premiações e a jornada do grupo, em uma experiência de scroll cinematográfica.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${unbounded.variable} ${manrope.variable} ${spaceMono.variable}`}>
      <body>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
