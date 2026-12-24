import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { baseOpenGraph } from './shared-metadata';
import { LangProvider } from '@/context/LangContext';
import { SearchProvider } from '@/context/SearchContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import IntroMusical from '@/components/IntroMusical';

// Fuentes locales: así el build no depende de que Google Fonts responda.
const dmSans = localFont({
  variable: '--font-dm-sans',
  src: './fonts/DMSans-latin.woff2',
  weight: '300 700',
  style: 'normal',
});

const fraunces = localFont({
  variable: '--font-fraunces',
  src: [
    { path: './fonts/Fraunces-latin.woff2', weight: '100 900', style: 'normal' },
    { path: './fonts/Fraunces-Italic-latin.woff2', weight: '100 900', style: 'italic' },
  ],
  adjustFontFallback: 'Times New Roman',
});

const bebasNeue = localFont({
  variable: '--font-bebas',
  src: './fonts/BebasNeue-latin.woff2',
  weight: '400',
  style: 'normal',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://festivalesdeargentina.com.ar'),
  title: 'Festivales de Argentina 2027 | Directorio Oficial',
  description: 'El directorio más completo de festivales, fiestas populares y eventos culturales de todo el país.',
  openGraph: {
    ...baseOpenGraph,
    url: 'https://festivalesdeargentina.com.ar',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${fraunces.variable} ${bebasNeue.variable}`}>
      <body>
        <SearchProvider>
          <LangProvider>
            <IntroMusical />
            <Header />
            {children}
            <Footer />
          </LangProvider>
        </SearchProvider>
      </body>
    </html>
  );
}
