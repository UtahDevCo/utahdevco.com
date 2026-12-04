import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../../constants';

export const metadata: Metadata = {
  title: 'Why Vibe-Coded AI Software Breaks Accounting (and How Senior Review Prevents It)',
  description:
    'Coding agents let teams ship internal tools in weeks, yet unreviewed AI code introduces silent financial bugs. See the production guardrails UtahDevCo enforces.',
  alternates: { canonical: '/guides/vibe-coded-ai-vs-production-engineering' },
};

const faqs: FaqItem[] = [
  {
    question: 'Does UtahDevCo use AI coding agents to build client software?',
    answer:
      'Yes. Coding agents let a small senior team ship custom internal tools and integrations in 2 to 4 weeks instead of quarters. The difference is that a principal engineer architects the system and reviews every line of code before it touches production.',
  },
  {
    question: 'What are the most common bugs in unreviewed AI-generated business tools?',
    answer:
      'Floating-point rounding drift on dollar amounts, cached balances that bypass spending or exposure limits, missing idempotency locks that fire duplicate payouts on retry, and weak authorization checks on admin routes.',
  },
  {
    question: 'Can you audit or harden an AI-built internal tool we already started?',
    answer:
      'Yes. Bring it to a free AI audit and we will inspect the architecture, database schema, and money paths so you know where the real risks sit before rolling it out to your team.',
  },
];

export default function VibeCodedAiGuardrailsPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-8'>
        <nav aria-label='Breadcrumb' className='text-sm text-neutral-600'>
          <Link href='/'>Home</Link> / <Link href='/guides'>Guides</Link> /{' '}
          <span className='text-neutral-900 font-medium'>Vibe-coded AI vs. production engineering</span>
        </nav>

        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Production Engineering · Draper &amp; Salt Lake City, Utah
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            Why vibe-coded AI software breaks accounting and payouts
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            AI coding agents can spin up a working internal app in a weekend. If nobody senior reviews the code, it
            will blow up your accounting on Tuesday. Here are the concrete production guardrails UtahDevCo enforces on
            every client system so you get AI speed without silent financial landmines.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>Five guardrails we enforce on every money path</h2>
          <ul className='list-disc pl-6 flex flex-col gap-2 text-sm sm:text-base text-neutral-800'>
            <li>
              Integer cents, never floating-point math: binary floats drift under addition and drop pennies. On{' '}
              <Link className='font-bold' href='/work/trikin-capital'>
                Trikin Capital
              </Link>
              , every monetary value is stored as integer cents and every rate as integer basis points.
            </li>
            <li>
              Zero caching on balances and exposure limits: a stale cache can let an underwriting or approval check
              pass when a limit has already been hit. We explicitly forbid response caching on financial paths.
            </li>
            <li>
              Append-only audit and evidence tables: approvals, signatures, verifications, and purchase confirmations
              are strictly insert-only so historical records can never be silently overwritten.
            </li>
            <li>
              Dry-run defaults and distributed locks: on{' '}
              <Link className='font-bold' href='/work/therapyanimalhub-com'>
                Therapy Animal Hub
              </Link>
              , payout runners default to dry-run mode, acquire a timed database lock so a retry can never double-pay,
              and pair with an independent read-only Stripe drift monitor.
            </li>
            <li>
              Human-in-the-loop release: automation drafts the ACH batch, invoice match, or payout schedule; an
              authorized human clicks final approve.
            </li>
          </ul>
        </section>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>Frequently asked questions</h2>
          {faqs.map((faq) => (
            <div className='border border-neutral-200 rounded-md p-5 flex flex-col gap-2' key={faq.question}>
              <h3 className='text-lg font-bold'>{faq.question}</h3>
              <p className='text-sm sm:text-base text-neutral-700'>{faq.answer}</p>
            </div>
          ))}
        </section>

        <section className='flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-md bg-secondary text-secondary-foreground'>
          <div className='flex flex-col gap-1'>
            <h2 className='text-xl font-bold'>Want AI speed with senior engineering oversight?</h2>
            <p className='text-sm text-neutral-300'>
              Start with our{' '}
              <Link className='text-white font-bold' href='/ai-readiness'>
                2-minute AI Readiness Quiz
              </Link>{' '}
              or book a free AI audit.
            </p>
          </div>
          <div className='flex gap-3 shrink-0'>
            <ContactDrawer
              trigger={
                <Button className='cursor-pointer bg-white text-black hover:bg-neutral-200' type='button'>
                  Request free AI audit
                </Button>
              }
            />
            <Button asChild className='no-underline' variant='cta'>
              <a href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
                Schedule call
              </a>
            </Button>
          </div>
        </section>
      </article>

      <Footer />
    </main>
  );
}
