import type { Metadata } from 'next';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

import { AiReadinessQuiz } from './quiz-client';

export const metadata: Metadata = {
  title: '2-Minute AI Readiness Quiz for Your Business',
  description:
    'Find out how well your team is integrating AI with your existing software tools. Take the 6-question AI Readiness Quiz and get a personalized scorecard and next steps.',
  alternates: { canonical: '/ai-readiness' },
  openGraph: {
    type: 'website',
    url: 'https://www.utahdevco.com/ai-readiness',
    title: '2-Minute AI Readiness Quiz | UtahDevCo',
    description:
      'Score how well your team integrates LLMs into QuickBooks, CRMs, ERPs, and daily workflows. Instant results and tailored recommendations.',
  },
  twitter: {
    card: 'summary_large_image',
    title: '2-Minute AI Readiness Quiz | UtahDevCo',
    description:
      'Find out whether your business is stuck in Chat-Tab AI or ready for integrated workforce automation.',
  },
};

export default function AiReadinessPage() {
  return (
    <main className='flex flex-col gap-8 items-center min-h-screen max-w-viewport w-screen'>
      <Header />

      <section className='w-full max-w-3xl px-4 sm:px-6 flex flex-col gap-6 pb-8'>
        <header className='flex flex-col gap-3 text-center sm:text-left border-b border-neutral-200 pb-5'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            UtahDevCo · 2-Minute Assessment
          </p>
          <h1 className='text-3xl sm:text-4xl font-bold leading-tight'>How well is your team actually using AI?</h1>
          <p className='text-sm sm:text-base text-neutral-700'>
            Answer 6 quick questions about your software stack and daily workflows. You will get your AI readiness score
            immediately, along with specific places where LLMs can plug directly into your existing tools.
          </p>
        </header>

        <AiReadinessQuiz />
      </section>

      <Footer />
    </main>
  );
}
