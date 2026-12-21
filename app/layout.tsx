import type { Metadata, Viewport } from 'next'
import { Cinzel, Geist_Mono, Newsreader, Playfair_Display } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/layout/Header'
import Navigation from '@/components/layout/Navigation'
import PaperCrumbles from '@/components/ui/PaperCrumbles'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9f7f1' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: 'SAHIL CHHATBAR — Software Developer',
    template: '%s | SAHIL CHHATBAR',
  },
  description:
    'Portfolio of Sahil Chhatbar. Software Developer specializing in React.js, Next.js, TypeScript, and modern web application development.',
  keywords: [
    'Sahil Chhatbar',
    'Sahil K. Chhatbar',
    'Software Developer',
    'Frontend Developer',
    'Full-Stack Developer',
    'React.js Developer',
    'Next.js Portfolio',
    'TypeScript',
    'Redux',
    'TanStack Query',
    'Lamda Logs',
  ],
  authors: [{ name: 'Sahil Chhatbar', url: 'https://github.com/SahilChhatbar' }],
  creator: 'Sahil Chhatbar',
  publisher: 'Sahil Chhatbar',
  metadataBase: new URL('https://sahil-chhatbar.runs-on.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sahil-chhatbar.runs-on.dev',
    title: 'SAHIL CHHATBAR — Software Developer',
    description:
      'Portfolio showcasing projects, experience, skills, and web application development by Sahil Chhatbar.',
    siteName: 'Sahil Chhatbar Portfolio',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sahil Chhatbar - Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAHIL CHHATBAR — Software Developer',
    description:
      'Portfolio showcasing projects, experience, skills, and web application development by Sahil Chhatbar.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: { google: 'A70S06eb7o9JkuXdJ4KLA5X1wxTpxjOmhj60fonjHKY' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${newsreader.variable} ${cinzel.variable} ${geistMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-paper-bg text-ink-black selection:bg-ink-primary selection:text-paper-bg flex min-h-screen flex-col"
      >
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`,
          }}
        />
        <PaperCrumbles />

        {/* Outer Broadsheet Paper Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-3 py-3 sm:px-6 sm:py-6 lg:px-8">
          {/* Header Area */}
          <Header />

          {/* Navigation Ribbon */}
          <Navigation />

          {/* Main Portfolio Content */}
          <main className="my-4 w-full flex-1">{children}</main>
        </div>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfilePage',
              mainEntity: {
                '@type': 'Person',
                name: 'Sahil Chhatbar',
                alternateName: 'Sahil K. Chhatbar',
                url: 'https://sahil-chhatbar.runs-on.dev',
                jobTitle: 'Software Developer',
                sameAs: [
                  'https://github.com/SahilChhatbar',
                  'https://www.linkedin.com/in/sahil-chhatbar-2b888523a/',
                  'https://www.opentalent.in/sahil-k-chhatbar',
                  'https://in.pinterest.com/sahilchhatbar/',
                  'https://www.instagram.com/_sahil0703/',
                ],
              },
            }),
          }}
        />
      </body>
    </html>
  )
}
