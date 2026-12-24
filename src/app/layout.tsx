import type { Metadata, Viewport } from 'next';
import { Caveat, Fraunces, Inter, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import './cap-poster.css';
import { AppStore } from '@/components/app/AppStore';
import { ServiceWorker } from '@/components/app/ServiceWorker';
import { ChunkRecovery } from '@/components/app/ChunkRecovery';
import { CCBrand } from '@/brand/brand-palette';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT', 'WONK'],
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  title: 'CookCap — A Family Cookbook',
  description:
    'CookCap — an interactive heirloom cookbook PWA. Name your book, flip pages, cook offline, keep family recipes forever.',
  applicationName: 'CookCap',
  manifest: `${BASE}/manifest.webmanifest`,
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'CookCap' },
  formatDetection: { telephone: false },
  metadataBase: new URL('https://shamikhahmed.github.io/CookCap'),
  openGraph: {
    title: 'CookCap — A Family Cookbook',
    description:
      'An interactive heirloom cookbook PWA — flip pages, cook offline, keep family recipes forever.',
    type: 'website',
    siteName: 'CookCap',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CookCap',
    description: 'A private heirloom cookbook that opens like a real hardcover.',
  },
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: `${BASE}/icons/icon.svg`, type: 'image/svg+xml' },
      { url: `${BASE}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: `${BASE}/icons/icon-192.png`, sizes: '192x192' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: CCBrand.h_ece1d1 },
    { media: '(prefers-color-scheme: dark)', color: CCBrand.h_1a1512 },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/* Always resolve system → light|dark so HIG chrome tokens never stay on light defaults under OS dark. */
const themeInit = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('cookcap-theme')||localStorage.getItem('jia-theme')||localStorage.getItem('grimoire-theme');var dark=window.matchMedia('(prefers-color-scheme: dark)').matches;d.setAttribute('data-theme',(t==='light'||t==='dark')?t:(dark?'dark':'light'));var s=localStorage.getItem('cookcap-skin')||'editorial';d.setAttribute('data-skin',s);var tabs=localStorage.getItem('cookcap-tabs')||'paper';d.setAttribute('data-tabs',tabs);var r=localStorage.getItem('cookcap-readmode')||'flip';d.setAttribute('data-readmode',r);var sc=parseFloat(d.style.getPropertyValue('--dt-scale'))||parseFloat(getComputedStyle(d).getPropertyValue('--dt-scale'))||1;var q=new URLSearchParams(location.search).get('dt');if(q)sc=parseFloat(q)||sc;try{var st=localStorage.getItem('cookcap-dt-scale');if(st&&!q)sc=parseFloat(st)||sc}catch(e){}sc=Math.min(2,Math.max(0.85,sc));d.style.setProperty('--dt-scale',sc.toFixed(3));d.dataset.dtScale=sc.toFixed(2);window.applyDynamicType=function(){}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSerif.variable} ${inter.variable} ${caveat.variable}`}
      data-skin="editorial"
      data-tabs="paper"
      data-readmode="flip"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body data-cap-app="1">
        <AppStore>{children}</AppStore>
        <ServiceWorker />
        <ChunkRecovery />
      </body>
    </html>
  );
}
