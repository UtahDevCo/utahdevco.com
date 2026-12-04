import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../../constants';

export const metadata: Metadata = {
  title: 'NetSuite, Fishbowl & ERP PDF Order-Entry AI in Utah',
  description:
    'Automate emailed PDF purchase orders, bills of lading, and 3-way invoice matching directly into NetSuite, Fishbowl, Acumatica, or QuickBooks with human exception review.',
  alternates: { canonical: '/integrations/netsuite-erp-pdf-ai' },
};

const faqs: FaqItem[] = [
  {
    question: 'What happens when a supplier sends a messy or scanned PDF that AI cannot read cleanly?',
    answer:
      'Our pipelines never guess silently. We combine OCR, multi-model LLM extraction, and an automated confidence judge gate. Clean fields flow straight through, while any uncertain line item routes to a fast human exception review queue.',
  },
  {
    question: 'Which ERPs and inventory systems can you connect to?',
    answer:
      'We build custom integrations for NetSuite, Fishbowl, Acumatica, Epicor, QuickBooks Online and Desktop, and legacy SQL or CSV-based distribution ERPs.',
  },
  {
    question: 'How do we test this on our real purchase orders and invoices?',
    answer:
      'Bring a sample week of PDF purchase orders, packing slips, or vendor invoices to a free AI audit. We will map the exact extraction and ERP sync architecture before you commit to any build.',
  },
];

export default function NetsuiteErpPdfAiPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-8'>
        <nav aria-label='Breadcrumb' className='text-sm text-neutral-600'>
          <Link href='/'>Home</Link> /{' '}
          <span className='text-neutral-900 font-medium'>NetSuite &amp; ERP PDF Automation</span>
        </nav>

        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Platform Integration · Utah Wholesale, Distribution &amp; Manufacturing
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            NetSuite, Fishbowl, and ERP PDF order-entry automation
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            Your staff should not be opening emailed PDFs on one monitor and typing SKUs into NetSuite, Fishbowl, or
            QuickBooks on the other. UtahDevCo builds AI document pipelines that extract purchase orders, bills of
            lading, and vendor invoices with a human exception queue so 10 hours of typing drops to 20 minutes of
            review.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>How our production PDF pipeline works</h2>
          <ul className='list-disc pl-6 flex flex-col gap-2 text-sm sm:text-base text-neutral-800'>
            <li>
              Automatic intake from email or folders: watch order and AP inboxes continuously so PDFs, spreadsheets,
              and scanned packing slips enter the pipeline the moment they arrive.
            </li>
            <li>
              OCR plus multi-model LLM extraction: parse SKUs, quantities, unit prices, ship-to addresses, and tax
              lines even when every vendor uses a different layout.
            </li>
            <li>
              Automated judge gate and exception queue: validate extracted totals and line items against your ERP
              catalog and open POs, flagging only discrepancies or low-confidence fields for a human clerk.
            </li>
            <li>
              Clean ERP and QuickBooks sync: push approved orders, receipts, and matched AP bills directly into
              NetSuite, Fishbowl, Acumatica, or QuickBooks with a complete audit trail.
            </li>
          </ul>
        </section>

        <section className='flex flex-col gap-3'>
          <h2 className='text-2xl font-bold'>Built on real high-stakes document engineering</h2>
          <p className='text-sm sm:text-base text-neutral-700 leading-relaxed'>
            For Topos, we engineered a document ingestion pipeline for notoriously messy Schedule K-1 tax PDFs using
            OCR, multi-model adversarial extraction, an automated judge gate, and a human review queue, backed by a
            deterministic calculation engine that checks cash conservation on every step. That exact same architecture
            handles distributor POs, BOLs, and 3-way AP matching cleanly.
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
            <h2 className='text-xl font-bold'>Still keying PDF purchase orders into your ERP by hand?</h2>
            <p className='text-sm text-neutral-300'>
              Take the{' '}
              <Link className='text-white font-bold' href='/ai-readiness'>
                2-minute AI Readiness Quiz
              </Link>{' '}
              or book a free AI audit using a sample week of your real PDFs.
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
