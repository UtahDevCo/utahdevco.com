import { Analytics } from '@vercel/analytics/next';
import clsx from 'clsx';
import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';

import { JsonLd, organizationSchema } from '@/components/json-ld';

import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.utahdevco.com'),
  title: {
    default: 'UtahDevCo | Free AI Audits & Integrated Workforce Automation in Utah',
    template: '%s | UtahDevCo',
  },
  description:
    'Free AI audits and custom software integrations for Utah businesses. We wire LLMs and automation directly into QuickBooks, CRMs, ERPs, and internal tools so your team uses AI inside their daily workflow.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.utahdevco.com',
    siteName: 'UtahDevCo',
    title: 'UtahDevCo | Free AI Audits & Integrated Workforce Automation',
    description:
      'Based in Draper and Salt Lake City, Utah. Start with a free AI audit to map where LLMs and custom integrations fit into the software your team already uses.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UtahDevCo | Free AI Audits for Utah Businesses',
    description:
      'Practical LLM integrations and workflow automation wired directly into your existing business software.',
  },
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html className={clsx('hidden-scroll', outfit.variable, inter.variable)} lang='en'>
      <head>
        <meta content='width=device-width, initial-scale=1.0' name='viewport' />
        <JsonLd data={organizationSchema} />
      </head>
      <body className='font-sans bg-[#FBF1DE] text-[#1d1b26] flex flex-col items-center overflow-x-hidden antialiased'>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
