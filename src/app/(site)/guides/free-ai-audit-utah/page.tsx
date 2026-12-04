import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../../constants';

export const metadata: Metadata = {
  title: 'Free AI Audit in Salt Lake City & Draper, Utah',
  description:
    'How UtahDevCo runs a free 3 to 5 day AI audit for Salt Lake City, Draper, Lehi, and Wasatch Front businesses to map practical LLM integrations into existing software.',
  alternates: { canonical: '/guides/free-ai-audit-utah' },
};

const faqs: FaqItem[] = [
  {
    question: 'Is the AI audit really free, and what is the catch?',
    answer:
      'Yes, the audit is $0 with zero obligation. We run it because showing you the exact bottlenecks inside your QuickBooks, ServiceTitan, ERP, or CRM stack is the fastest way to earn your trust. If you want us to build the integrations afterward, we send a tailored proposal. If you want to hand the roadmap to an internal developer, you keep it for free.',
  },
  {
    question: 'Who actually conducts the audit?',
    answer:
      'Chris Esplin and senior principal engineers in Draper, Utah, never junior account managers reading off a slide deck. We inspect real screens, real spreadsheets, and real API docs so every recommendation is technically sound.',
  },
  {
    question: 'Do you meet onsite along the Wasatch Front?',
    answer:
      'Yes. We are based in Draper and regularly meet onsite with teams in Salt Lake City, Sandy, South Jordan, Lehi, Provo, and Ogden, as well as over Zoom.',
  },
];

export default function FreeAiAuditUtahPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-8'>
        <nav aria-label='Breadcrumb' className='text-sm text-neutral-600'>
          <Link href='/'>Home</Link> / <Link href='/guides'>Guides</Link> /{' '}
          <span className='text-neutral-900 font-medium'>Free AI audit in Utah</span>
        </nav>

        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Wasatch Front · Salt Lake City, Draper, Lehi, Provo, Ogden
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            What a free AI audit actually looks like for a Utah business
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            Before you buy another SaaS subscription or hire a full-time engineer, UtahDevCo spends 3 to 5 business
            days mapping how your team uses QuickBooks, ServiceTitan, NetSuite, CRMs, spreadsheets, and vendor portals.
            You walk away with a plainspoken engineering roadmap at zero cost.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>The 3-step audit process</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div className='border border-neutral-200 rounded-md p-5 flex flex-col gap-2 bg-neutral-50'>
              <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>Day 1</span>
              <h3 className='text-lg font-bold'>Shadow the real work</h3>
              <p className='text-sm text-neutral-700'>
                We sit with your office manager, controller, or ops lead for 45 to 60 minutes (onsite or on Zoom) and
                watch the actual tabs, PDFs, and spreadsheets they touch every week.
              </p>
            </div>
            <div className='border border-neutral-200 rounded-md p-5 flex flex-col gap-2 bg-neutral-50'>
              <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>Days 2 to 3</span>
              <h3 className='text-lg font-bold'>Architecture and API check</h3>
              <p className='text-sm text-neutral-700'>
                Senior engineers verify which tools have APIs, which portals need guarded Playwright workers, and where
                LLMs with human review queues eliminate the most hours safely.
              </p>
            </div>
            <div className='border border-neutral-200 rounded-md p-5 flex flex-col gap-2 bg-neutral-50'>
              <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>Days 4 to 5</span>
              <h3 className='text-lg font-bold'>Written roadmap and proposal</h3>
              <p className='text-sm text-neutral-700'>
                We walk you through a prioritized written roadmap showing what to fix first, what to leave alone, and
                a tailored proposal if you want UtahDevCo to build it.
              </p>
            </div>
          </div>
        </section>

        <section className='flex flex-col gap-3'>
          <h2 className='text-2xl font-bold'>Want a 2-minute baseline before we talk?</h2>
          <p className='text-sm sm:text-base text-neutral-700 leading-relaxed'>
            Take our{' '}
            <Link className='font-bold' href='/ai-readiness'>
              2-minute AI Readiness Quiz
            </Link>{' '}
            to score your current stack immediately with no email required. You can send your scorecard straight to
            Chris so we walk into your intro call already knowing your software and bottlenecks.
          </p>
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
            <h2 className='text-xl font-bold'>Book your free Utah AI audit</h2>
            <p className='text-sm text-neutral-300'>
              Grab a 20-minute intro call or send us the workflow that eats up the most hours in your office.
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
