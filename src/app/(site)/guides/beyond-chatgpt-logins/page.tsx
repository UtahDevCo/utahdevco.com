import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../../constants';

export const metadata: Metadata = {
  title: 'Moving Beyond ChatGPT Logins to Integrated Workforce AI',
  description:
    'Why buying standalone ChatGPT seats stalls after two weeks, and how Utah businesses integrate LLMs directly into QuickBooks, CRMs, ERPs, and internal databases.',
  alternates: { canonical: '/guides/beyond-chatgpt-logins' },
};

const faqs: FaqItem[] = [
  {
    question: 'Why do most companies see low ROI from team ChatGPT subscriptions?',
    answer:
      'Standalone chat tabs force employees to copy data out of their real software, paste it into a prompt, check the answer, and copy it back. Within two weeks, busy staff drop the chat tab because it adds extra steps to their day.',
  },
  {
    question: 'What does integrated workforce AI look like day to day?',
    answer:
      'Staff never open a blank prompt box. Emailed PDFs arrive pre-extracted in an exception review queue, support tools draft replies grounded in your live customer database, and reconciliation jobs flag mismatches before month-end.',
  },
  {
    question: 'How do we keep sensitive company data safe when wiring LLMs into our tools?',
    answer:
      'We connect through enterprise API endpoints with zero-data-retention settings, enforce role-based access controls so LLMs only read data the user is allowed to see, and keep humans on the approval button for any financial action.',
  },
];

export default function BeyondChatGptLoginsPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-8'>
        <nav aria-label='Breadcrumb' className='text-sm text-neutral-600'>
          <Link href='/'>Home</Link> / <Link href='/guides'>Guides</Link> /{' '}
          <span className='text-neutral-900 font-medium'>Moving beyond ChatGPT logins</span>
        </nav>

        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Workforce AI Blueprint · Draper &amp; Salt Lake City, Utah
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            Moving beyond ChatGPT logins to integrated workforce AI
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            Most businesses try to adopt AI by buying everyone a ChatGPT login and running a one-hour prompt workshop.
            Two weeks later, half the team stopped opening it and the other half is pasting sensitive spreadsheets into
            a browser tab. AI pays off when LLMs connect directly to the software your team opens every morning.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>Chat-tab AI vs. integrated workforce AI</h2>
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse border border-neutral-300 text-sm sm:text-base'>
              <thead>
                <tr className='bg-neutral-100 text-left'>
                  <th className='border border-neutral-300 p-3 font-bold'>Dimension</th>
                  <th className='border border-neutral-300 p-3 font-bold'>Standalone ChatGPT logins</th>
                  <th className='border border-neutral-300 p-3 font-bold bg-secondary text-secondary-foreground'>
                    Integrated workforce AI
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className='border border-neutral-300 p-3 font-bold'>Daily workflow</td>
                  <td className='border border-neutral-300 p-3'>Copy data out of ERP/CRM, paste into chat, copy back</td>
                  <td className='border border-neutral-300 p-3 bg-neutral-50'>
                    Runs automatically inside your existing tools and review queues
                  </td>
                </tr>
                <tr>
                  <td className='border border-neutral-300 p-3 font-bold'>Context and accuracy</td>
                  <td className='border border-neutral-300 p-3'>No access to live inventory, customers, or books</td>
                  <td className='border border-neutral-300 p-3 bg-neutral-50'>
                    Grounded directly in your database, vetted docs, and validation rules
                  </td>
                </tr>
                <tr>
                  <td className='border border-neutral-300 p-3 font-bold'>Team adoption</td>
                  <td className='border border-neutral-300 p-3'>Drops off after two weeks</td>
                  <td className='border border-neutral-300 p-3 bg-neutral-50'>
                    High adoption because staff open the same screens they already know
                  </td>
                </tr>
                <tr>
                  <td className='border border-neutral-300 p-3 font-bold'>Auditability</td>
                  <td className='border border-neutral-300 p-3'>Untracked prompts in personal chat histories</td>
                  <td className='border border-neutral-300 p-3 bg-neutral-50'>
                    Logged inputs, confidence checks, and human sign-off on exceptions
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className='flex flex-col gap-3'>
          <h2 className='text-2xl font-bold'>What integrated AI looks like in production</h2>
          <ul className='list-disc pl-6 flex flex-col gap-2 text-sm sm:text-base text-neutral-800'>
            <li>
              For{' '}
              <Link className='font-bold' href='/work/wiley'>
                Wiley
              </Link>
              , we retired HelpScout by building a native help center on their existing Firestore database with Gemini
              embeddings so answers stay grounded in their documentation and live customer accounts.
            </li>
            <li>
              For Topos, OCR and multi-model extraction parse messy Schedule K-1 PDFs and route only uncertain fields
              to a human review queue.
            </li>
            <li>
              For{' '}
              <Link className='font-bold' href='/work/trikin-capital'>
                Trikin Capital
              </Link>
              , a hosted Playwright bot drafts ACH batches in a banking partner portal and writes statuses back to the
              internal ledger while an executive keeps final click-to-approve control.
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
            <h2 className='text-xl font-bold'>See where your team lands on the AI maturity scale</h2>
            <p className='text-sm text-neutral-300'>
              Take our{' '}
              <Link className='text-white font-bold' href='/ai-readiness'>
                2-minute AI Readiness Quiz
              </Link>{' '}
              or book a free AI audit to map your existing software stack.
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
