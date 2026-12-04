import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../../constants';

export const metadata: Metadata = {
  title: 'QuickBooks AI Integration & Back-Office Automation in Utah',
  description:
    'Connect LLMs, PDF invoice extraction, and automated payout reconciliation directly to QuickBooks Online or Desktop for Utah businesses. Start with a free AI audit.',
  alternates: { canonical: '/integrations/quickbooks-ai' },
};

const faqs: FaqItem[] = [
  {
    question: 'Can you integrate AI with QuickBooks Online and QuickBooks Desktop without replacing our books?',
    answer:
      'Yes. Keep QuickBooks as your accounting system of record. We build the AI and automation layer around it so invoices, vendor bills, job costing, and reconciliation checks flow cleanly into QuickBooks with human approval before anything posts.',
  },
  {
    question: 'How do you stop automated QuickBooks syncs from creating duplicate entries or rounding errors?',
    answer:
      'Every financial workflow we build uses integer-cent math (never floating-point numbers), idempotency locks so retries never double-post, and read-only drift monitors that compare your operational database against live payment records.',
  },
  {
    question: 'How do we know which QuickBooks workflows to automate first?',
    answer:
      'Start with our free AI audit or take the 2-minute AI Readiness Quiz. We review the spreadsheets, PDFs, and manual exports your accounting team touches every week and hand you a written roadmap before you spend a dollar.',
  },
];

export default function QuickBooksAiPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-8'>
        <nav aria-label='Breadcrumb' className='text-sm text-neutral-600'>
          <Link href='/'>Home</Link> / <span className='text-neutral-900 font-medium'>QuickBooks AI Integration</span>
        </nav>

        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Platform Integration · Draper &amp; Salt Lake City, Utah
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            QuickBooks AI integration and back-office automation in Utah
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            QuickBooks is great at accounting, and terrible as a copy-paste destination. UtahDevCo connects LLMs,
            document pipelines, and custom reconciliation tools directly to QuickBooks Online and Desktop so your
            finance team stops re-keying PDFs, invoices, and spreadsheet tabs every week.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>High-impact QuickBooks workflows we automate</h2>
          <ul className='list-disc pl-6 flex flex-col gap-2 text-sm sm:text-base text-neutral-800'>
            <li>
              Vendor PDF invoice and PO entry: extract line items, SKUs, and totals from emailed PDFs, validate them
              against open purchase orders, and route only exceptions for review before syncing to QuickBooks.
            </li>
            <li>
              Field-service and ERP sync: reconcile ServiceTitan, Jobber, NetSuite, or Fishbowl jobs, invoices, and
              credit memos with QuickBooks automatically instead of exporting CSVs every Friday.
            </li>
            <li>
              Commission, spiff, and multi-party payout calculation: replace fragile payroll spreadsheets with
              auditable calculation rules and live payment drift checks.
            </li>
            <li>
              Bank and vendor portal drafting: wrap portals that lack APIs in guarded Playwright workers that draft
              batches and sync tracking IDs back to your ledger while a human clicks final approve.
            </li>
          </ul>
        </section>

        <section className='flex flex-col gap-3'>
          <h2 className='text-2xl font-bold'>Financial precision built by senior engineers</h2>
          <p className='text-sm sm:text-base text-neutral-700 leading-relaxed'>
            Accounting data has zero room for AI guesswork. On{' '}
            <Link className='font-bold' href='/work/trikin-capital'>
              Trikin Capital
            </Link>
            , we enforced integer-cent math, dual approvals, and append-only audit logs directly in code. On{' '}
            <Link className='font-bold' href='/work/therapyanimalhub-com'>
              Therapy Animal Hub
            </Link>
            , we built dry-run-by-default payout runners with database locks and an independent Stripe drift monitor
            that catches dropped refund webhooks before month-end close.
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
            <h2 className='text-xl font-bold'>Still copying spreadsheets into QuickBooks every week?</h2>
            <p className='text-sm text-neutral-300'>
              Take the{' '}
              <Link className='text-white font-bold' href='/ai-readiness'>
                2-minute AI Readiness Quiz
              </Link>{' '}
              or book a free AI audit to map your QuickBooks stack.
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
