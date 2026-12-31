import type { Metadata } from 'next'
import { Fraunces, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'
import { SITE_URL } from '@/lib/site'
import CaptureUtm from '@/components/CaptureUtm'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'The Gamer Scene',
    template: '%s — The Gamer Scene',
  },
  description: 'An independent gaming publication. Reviews, news, and criticism published weekly.',
  openGraph: {
    title: 'The Gamer Scene',
    description: 'An independent gaming publication. Reviews, news, and criticism published weekly.',
    type: 'website',
    siteName: 'The Gamer Scene',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Gamer Scene',
    description: 'An independent gaming publication.',
  },
  other: {
    'google-adsense-account': 'ca-pub-3986912390941751',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* RSS Feed autodiscovery */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="The Gamer Scene"
          href="/feed.xml"
        />
        {/* Ezoic Privacy Scripts — must load first for consent compliance */}
        <Script
          data-cfasync="false"
          src="https://cmp.gatekeeperconsent.com/min.js"
          strategy="beforeInteractive"
        />
        <Script
          data-cfasync="false"
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          strategy="beforeInteractive"
        />
        {/* Ezoic Header Script — initializes ad system */}
        <Script
          src="//www.ezojs.com/ezoic/sa.min.js"
          strategy="beforeInteractive"
        />
        <Script
          id="ezoic-standalone-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.ezstandalone = window.ezstandalone || {}; ezstandalone.cmd = ezstandalone.cmd || [];`,
          }}
        />
        <Script
          src="//ezoicanalytics.com/analytics.js"
          strategy="beforeInteractive"
        />
      </head>
      <body data-theme="newsprint">
        <CaptureUtm />
        {children}
        <Analytics />
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-BXRRBXKLPX"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-BXRRBXKLPX');
            `,
          }}
        />
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3986912390941751"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Site analytics tracker */}
        <Script
          src="https://web-production-694ea.up.railway.app/tracker.js"
          data-site-id="a03e4831-0201-40bf-b858-eb29d4ab68b6"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
