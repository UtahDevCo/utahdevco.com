import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { buildFaqSchema, type FaqItem, JsonLd } from '@/components/json-ld';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../constants';

export const metadata: Metadata = {
  title: 'How the Free AI Audit Works',
  description:
    'How UtahDevCo runs free AI audits for Utah businesses to identify practical LLM integrations with existing software tools, followed by a tailored roadmap and proposal.',
  alternates: { canonical: '/how-it-works' },
};

const faqs: FaqItem[] = [
  {
    question: 'What does the free AI audit include?',
    answer:
      'We spend 3 to 5 business days reviewing your daily workflows, interviewing staff, and inspecting the software your team already runs (QuickBooks, ServiceTitan, CRMs, ERPs, spreadsheets, and vendor portals). You receive a written AI and automation roadmap showing the highest-impact places to integrate LLMs into your existing tools. You keep that roadmap at zero cost even if you never hire us.',
  },
  {
    question: 'How is this different from buying ChatGPT seats or an AI workshop?',
    answer:
      'Prompt workshops leave employees copying company data into a standalone chat tab, which most teams stop doing within two weeks. We focus on integrating LLMs directly into your existing databases, documents, and software workflows so staff use AI naturally inside the tools they already open every day.',
  },
  {
    question: 'How does pricing work if we want UtahDevCo to build it?',
    answer:
      'Every company has a different software stack and priority list. After the free AI audit, we put together a tailored proposal matched to the specific integrations or internal tools you want to build first. There is zero obligation to move forward.',
  },
  {
    question: 'Do we have to replace our current ERP, CRM, or accounting software?',
    answer:
      'No. Keep standard tools like QuickBooks, Gusto, ServiceTitan, or your existing ERP. We build the AI and automation layer around your current stack so your team gets immediate leverage without a painful migration.',
  },
  {
    question: 'How fast do the first integrations go live?',
    answer:
      'Because senior engineers build with modern coding agents and review every commit, most initial AI workflows and custom integrations launch in 2 to 4 weeks.',
  },
];

export default function HowItWorksPage() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen'>
      <JsonLd data={buildFaqSchema(faqs)} />
      <Header />

      <article className='w-full max-w-4xl px-4 sm:px-6 flex flex-col gap-10'>
        <header className='flex flex-col gap-4 border-b border-neutral-200 pb-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-neutral-500'>
            Free AI Audits for Utah Businesses. Updated November 2026.
          </p>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight'>
            Start with a free AI audit. Integrate LLMs into the tools your team already uses.
          </h1>
          <p className='text-base sm:text-lg text-neutral-800'>
            Before you spend money on custom software or another AI subscription, we review your real workflows and
            software stack for free. You walk away with a clear roadmap of where LLMs and automation will save your team
            the most time, plus a tailored proposal if you want us to build it.
          </p>
        </header>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl sm:text-3xl font-bold'>Where integrated AI pays off first</h2>
          <p className='text-sm sm:text-base text-neutral-700'>
            During the audit, we look for repetitive workflows where connecting an LLM or custom automation to your
            existing software eliminates hours of manual effort every week.
          </p>
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse border border-neutral-300 text-sm sm:text-base'>
              <thead>
                <tr className='bg-neutral-100 text-left'>
                  <th className='border border-neutral-300 p-3 font-bold'>Common bottleneck</th>
                  <th className='border border-neutral-300 p-3 font-bold'>Integrated AI / automation approach</th>
                  <th className='border border-neutral-300 p-3 font-bold'>Operational result</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className='border border-neutral-300 p-3 font-bold'>PDF and document re-keying</td>
                  <td className='border border-neutral-300 p-3'>
                    OCR and multi-model LLM extraction with an exception review queue wired directly into your ERP or
                    QuickBooks.
                  </td>
                  <td className='border border-neutral-300 p-3'>Staff reviews flagged exceptions instead of typing forms from scratch</td>
                </tr>
                <tr className='bg-neutral-50'>
                  <td className='border border-neutral-300 p-3 font-bold'>Disconnected support and ops tools</td>
                  <td className='border border-neutral-300 p-3'>
                    Native internal tools and retrieval-backed AI assistants connected straight to your live customer
                    database and documentation.
                  </td>
                  <td className='border border-neutral-300 p-3'>Faster answers with zero per-seat SaaS bloat</td>
                </tr>
                <tr>
                  <td className='border border-neutral-300 p-3 font-bold'>Multi-system swivel-chair work</td>
                  <td className='border border-neutral-300 p-3'>
                    One custom workflow layer gluing together ServiceTitan, QuickBooks, CRMs, spreadsheets, or portals
                    that lack APIs.
                  </td>
                  <td className='border border-neutral-300 p-3'>Eliminates 15+ hours a week of copy-pasting and typo rework</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl sm:text-3xl font-bold'>Who gets the most out of an audit</h2>
          <p className='text-sm sm:text-base text-neutral-700'>
            We work best with established Utah businesses that already have real volume running through existing tools:
          </p>
          <ul className='list-disc pl-6 flex flex-col gap-2 text-sm sm:text-base text-neutral-800'>
            <li>Teams spending 15+ hours a week copying data between software tools, PDFs, emails, and spreadsheets.</li>
            <li>Owners and operations leads who want their staff using AI inside real workflows rather than isolated chat tabs.</li>
            <li>Companies running on QuickBooks, ServiceTitan, Jobber, NetSuite, CRMs, or legacy vendor portals.</li>
          </ul>
          <p className='text-sm text-neutral-700'>
            Example industry playbooks:{' '}
            <Link className='font-bold' href='/industries/home-services'>
              Home Services
            </Link>{' '}
            and{' '}
            <Link className='font-bold' href='/industries/wholesale-distribution'>
              Wholesale &amp; Distribution
            </Link>
            .
          </p>
        </section>

        <section className='flex flex-col gap-5'>
          <h2 className='text-2xl sm:text-3xl font-bold'>Frequently asked questions</h2>
          <div className='flex flex-col gap-4'>
            {faqs.map((faq) => (
              <div className='border border-neutral-200 rounded-md p-5 flex flex-col gap-2' key={faq.question}>
                <h3 className='text-lg font-bold'>{faq.question}</h3>
                <p className='text-sm sm:text-base text-neutral-700'>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className='flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-md bg-secondary text-secondary-foreground'>
          <div className='flex flex-col gap-1'>
            <h2 className='text-xl sm:text-2xl font-bold'>Ready for your free AI audit?</h2>
            <p className='text-sm text-neutral-300'>
              Book a 20-minute intro call or tell us which software tools slow your team down most.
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
