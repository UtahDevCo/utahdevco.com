import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../../constants';

export const metadata: Metadata = {
  title: 'ServiceTitan & Jobber AI Integration with QuickBooks in Utah',
  description:
    'Custom AI workflows connecting ServiceTitan, Jobber, QuickBooks, and supplier PDFs for Utah HVAC, plumbing, electrical, and roofing teams. Start with a free AI audit.',
  alternates: { canonical: '/integrations/servicetitan-ai' },
};

const faqs: FaqItem[] = [
  {
    question: 'Does UtahDevCo replace ServiceTitan or Jobber?',
    answer:
      'No. ServiceTitan and Jobber stay your core dispatch and field-service platforms. We build the custom AI and automation layer that connects them cleanly to QuickBooks, supplier invoices, job-costing reports, and payroll spreadsheets.',
  },
  {
    question: 'Which AI workflows save the most time in an HVAC or plumbing office?',
    answer:
      'Matching emailed supplier PDF invoices against truck and job POs, running daily ServiceTitan-to-QuickBooks discrepancy checks, calculating technician commissions and spiffs in code, and automating follow-up on unsold estimates.',
  },
  {
    question: 'How long does it take to connect ServiceTitan and QuickBooks workflows?',
    answer:
      'We start with a 3 to 5 business day free AI audit to map your exact bottlenecks. Most initial custom integrations and document pipelines go live with your office staff in 2 to 4 weeks.',
  },
];

export default function ServiceTitanAiPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-8'>
        <nav aria-label='Breadcrumb' className='text-sm text-neutral-600'>
          <Link href='/'>Home</Link> /{' '}
          <span className='text-neutral-900 font-medium'>ServiceTitan &amp; Jobber AI Integration</span>
        </nav>

        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Platform Integration · Utah Home Services &amp; Field Operations
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            ServiceTitan and Jobber AI integration with QuickBooks in Utah
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            Office managers at ServiceTitan and Jobber shops often spend 15 to 25 hours a week reconciling jobs with
            QuickBooks, matching supplier PDFs, and fixing commission spreadsheets. Our team in Draper and Salt Lake
            City builds custom AI and automation layers that connect those tools directly.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold'>Where we connect AI into your field-service stack</h2>
          <ul className='list-disc pl-6 flex flex-col gap-2 text-sm sm:text-base text-neutral-800'>
            <li>
              Reconcile ServiceTitan or Jobber against QuickBooks daily so missing invoices, tax mismatches, and
              unbilled parts show up right away instead of at month-end.
            </li>
            <li>
              Pull parts lists and prices out of emailed supplier PDFs, match them to open job POs, and flag margin
              leaks automatically.
            </li>
            <li>
              Replace commission and spiff spreadsheets with auditable calculation code your ops manager can check in
              seconds.
            </li>
            <li>
              Automate supplier and manufacturer warranty portals that have no API so CSRs stop re-typing serial
              numbers and job details by hand.
            </li>
          </ul>
        </section>

        <section className='flex flex-col gap-3'>
          <h2 className='text-2xl font-bold'>Connecting multiple vendor systems</h2>
          <p className='text-sm sm:text-base text-neutral-700 leading-relaxed'>
            For{' '}
            <Link className='font-bold' href='/work/wiley'>
              Wiley
            </Link>
            , we wrapped four separate telecom, carrier, hardware provisioning, and billing backends behind one
            operator dashboard. For{' '}
            <Link className='font-bold' href='/work/therapyanimalhub-com'>
              Therapy Animal Hub
            </Link>
            , we combined intake, live document generation, Stripe payouts, and Twilio SMS into a single provider
            queue.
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
            <h2 className='text-xl font-bold'>Tired of acting as human glue between ServiceTitan and QuickBooks?</h2>
            <p className='text-sm text-neutral-300'>
              Take the{' '}
              <Link className='text-white font-bold' href='/ai-readiness'>
                2-minute AI Readiness Quiz
              </Link>{' '}
              or book a free AI audit with our Draper engineering team.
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
