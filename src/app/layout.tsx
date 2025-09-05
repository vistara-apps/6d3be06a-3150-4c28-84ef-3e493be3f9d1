import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Know Your Rights Cards',
  description: 'Instant access to your rights and de-escalation tools, anywhere, anytime.',
  keywords: 'civil rights, police interaction, legal rights, de-escalation, emergency tools',
  authors: [{ name: 'Know Your Rights Cards Team' }],
  creator: 'Know Your Rights Cards',
  publisher: 'Know Your Rights Cards',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://know-your-rights-cards.vercel.app'),
  openGraph: {
    title: 'Know Your Rights Cards',
    description: 'Instant access to your rights and de-escalation tools, anywhere, anytime.',
    url: 'https://know-your-rights-cards.vercel.app',
    siteName: 'Know Your Rights Cards',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Know Your Rights Cards - Instant access to your rights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Know Your Rights Cards',
    description: 'Instant access to your rights and de-escalation tools, anywhere, anytime.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add verification tokens as needed
  },
  alternates: {
    canonical: 'https://know-your-rights-cards.vercel.app',
    languages: {
      'en-US': 'https://know-your-rights-cards.vercel.app',
      'es-ES': 'https://know-your-rights-cards.vercel.app/es',
    },
  },
  category: 'Legal Tools',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#4F46E5" />
        <meta name="msapplication-TileColor" content="#4F46E5" />
        
        {/* Viewport meta tag for responsive design */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Security headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
        
        {/* Base Mini App specific meta tags */}
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="/frame-image.png" />
        <meta name="fc:frame:button:1" content="Access Rights Guide" />
        <meta name="fc:frame:button:1:action" content="link" />
        <meta name="fc:frame:button:1:target" content="https://know-your-rights-cards.vercel.app" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <div id="root">
          {children}
        </div>
        
        {/* Service Worker registration script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

