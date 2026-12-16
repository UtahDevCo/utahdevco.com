import type { Metadata } from 'next';
import NextImage from 'next/image';
import Link from 'next/link';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { HeroFlipCard } from '@/components/hero-flip-card';
import { AdobeSvg, DomoSvg, PluralsightSvg, RouteSvg, WileySvg } from '@/components/logos';

import { CONSTANTS } from '../../../constants';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const TOOL_PILLS = [
  { label: 'QuickBooks', href: '/integrations/quickbooks-ai' },
  { label: 'ServiceTitan', href: '/integrations/servicetitan-ai' },
  { label: 'NetSuite', href: '/integrations/netsuite-erp-pdf-ai' },
  { label: 'Your CRM', href: '/how-it-works' },
  { label: 'Spreadsheets', href: '/guides/beyond-chatgpt-logins' },
];

const SOLUTION_CARDS = [
  {
    category: 'INTEGRATION',
    title: 'QuickBooks AI',
    href: '/integrations/quickbooks-ai',
    bgClass: 'bg-[#A8DCCB]',
  },
  {
    category: 'INTEGRATION',
    title: 'ServiceTitan AI',
    href: '/integrations/servicetitan-ai',
    bgClass: 'bg-[#A8DCCB]',
  },
  {
    category: 'INTEGRATION',
    title: 'ERP and PDF processing',
    href: '/integrations/netsuite-erp-pdf-ai',
    bgClass: 'bg-[#A8DCCB]',
  },
  {
    category: 'INDUSTRY',
    title: 'Home services',
    href: '/industries/home-services',
    bgClass: 'bg-[#F6CFA0]',
  },
  {
    category: 'INDUSTRY',
    title: 'Wholesale and distribution',
    href: '/industries/wholesale-distribution',
    bgClass: 'bg-[#F6CFA0]',
  },
];

const FIELD_GUIDES = [
  {
    title: 'Beyond ChatGPT logins',
    subtitle: 'Why standalone chat tabs stall and how integrated AI sticks.',
    href: '/guides/beyond-chatgpt-logins',
  },
  {
    title: 'Automating bank portals without APIs',
    subtitle: 'Guarded Playwright ACH batch drafting with human release.',
    href: '/guides/automating-bank-portals-without-apis',
  },
  {
    title: 'Replacing expensive SaaS with custom workflows',
    subtitle: 'Consolidating provisioning, billing, and AI-backed support.',
    href: '/guides/replacing-expensive-saas-with-custom-workflows',
  },
  {
    title: 'Automating payouts and catching payment drift',
    subtitle: 'Daily Stripe Connect runs paired with read-only drift checks.',
    href: '/guides/automated-payouts-and-payment-reconciliation',
  },
];

export default function Home() {
  return (
    <div className='flex min-h-screen w-full flex-col bg-[#FBF1DE] text-[#1d1b26]'>
      <Header />

      <main className='flex w-full flex-1 flex-col'>
        <HeroSection />
        <ToolsBar />
        <ProblemSection />
        <StepsSection />
        <ProofSection />
        <SolutionsSection />
        <TeamAndGuidesSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className='udc-topo border-b-2 border-[#1d1b26]'>
      <div className='relative mx-auto flex max-w-[1180px] flex-wrap items-center gap-12 px-6 py-14 sm:py-18 lg:gap-14 lg:py-20'>
        <div className='flex flex-1 basis-[460px] flex-col gap-5 sm:gap-6'>
          <h1 className='m-0 font-display text-[38px] font-extrabold leading-[1.04] tracking-[-0.02em] text-[#1d1b26] sm:text-[48px] lg:text-[56px]'>
            Stop re-keying data between QuickBooks, your CRM and your inbox.
          </h1>

          <p className='m-0 max-w-[560px] text-lg leading-[1.55] text-[#3a3546] sm:text-[19px]'>
            We connect AI to the software you already run, so your team reviews exceptions instead of copying and
            pasting. It starts with a free audit.
          </p>

          <div className='flex flex-wrap items-center gap-5 pt-1'>
            <a className='udc-btn' href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
              Book a free AI audit
            </a>
          </div>
        </div>

        <HeroFlipCard />
      </div>
    </section>
  );
}

function ToolsBar() {
  return (
    <section className='border-b-2 border-[#1d1b26] bg-[#A8DCCB]'>
      <div className='mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-5 px-6 py-5'>
        <div className='font-display text-[17px] font-semibold text-[#1d1b26]'>
          Works with the tools you already pay for
        </div>
        <div className='flex flex-wrap gap-3 text-sm font-semibold'>
          {TOOL_PILLS.map((pill) => (
            <Link
              className='rounded-full border-2 border-[#1d1b26] bg-[#FFF8EC] px-4 py-2 text-[#1d1b26] no-underline transition-colors hover:bg-[#F6CFA0] hover:text-[#1d1b26]'
              href={pill.href}
              key={pill.label}
            >
              {pill.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className='udc-topo udc-topo-l'>
      <div className='relative mx-auto flex max-w-[1180px] flex-col gap-8 px-6 py-16 sm:py-20'>
        <h2 className='m-0 font-display text-3xl font-bold tracking-[-0.01em] sm:text-[40px]'>Sound familiar?</h2>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          <div className='udc-panel flex flex-col gap-3 p-6 sm:p-7'>
            <svg
              aria-hidden='true'
              fill='none'
              height='44'
              stroke='#1d1b26'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 44 44'
              width='44'
            >
              <rect fill='#F6CFA0' height='22' rx='3' width='16' x='4' y='8' />
              <rect fill='#A8DCCB' height='22' rx='3' width='16' x='24' y='14' />
              <path d='M14 36c6 4 14 4 18-2M28 6c-4-2-10-2-14 2' />
            </svg>
            <h3 className='m-0 font-display text-[21px] font-bold'>Copying between systems</h3>
            <p className='m-0 leading-[1.55] text-[#3a3546]'>Orders, invoices and job notes typed in twice.</p>
          </div>

          <div className='udc-panel flex flex-col gap-3 p-6 sm:p-7'>
            <svg
              aria-hidden='true'
              fill='none'
              height='44'
              stroke='#1d1b26'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 44 44'
              width='44'
            >
              <rect fill='#B7A6D3' height='32' rx='4' width='32' x='6' y='6' />
              <path d='M6 16h32M6 26h32M18 6v32M28 6v32' />
            </svg>
            <h3 className='m-0 font-display text-[21px] font-bold'>Checks that live in someone&apos;s head</h3>
            <p className='m-0 leading-[1.55] text-[#3a3546]'>
              Approvals, limits and reconciliations done by memory and spreadsheet.
            </p>
          </div>

          <div className='udc-panel flex flex-col gap-3 p-6 sm:p-7'>
            <svg
              aria-hidden='true'
              fill='none'
              height='44'
              stroke='#1d1b26'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 44 44'
              width='44'
            >
              <path d='M8 10h28v20H20l-8 6v-6H8z' fill='#EFA27F' />
              <path d='M15 18h14M15 23h8' />
            </svg>
            <h3 className='m-0 font-display text-[21px] font-bold'>AI seats nobody uses</h3>
            <p className='m-0 leading-[1.55] text-[#3a3546]'>
              ChatGPT logins that never touch the systems where the work happens.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section className='border-y-2 border-[#1d1b26] bg-[#F6CFA0]' id='steps'>
      <div className='mx-auto flex max-w-[1180px] flex-col gap-9 px-6 py-16 sm:py-20'>
        <h2 className='m-0 font-display text-3xl font-bold tracking-[-0.01em] sm:text-[40px]'>
          The trail from audit to live tool
        </h2>

        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
          <div className='flex flex-col gap-3'>
            <div className='flex items-center gap-3'>
              <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#1d1b26] bg-[#3FB8C2] font-display text-2xl font-extrabold text-[#1d1b26]'>
                1
              </div>
              <div className='flex-1 border-t-[3px] border-dashed border-[#1d1b26]' />
            </div>
            <div className='text-[13px] font-bold uppercase tracking-[0.08em] text-[#1d1b26]'>FREE · 3 TO 5 DAYS</div>
            <h3 className='m-0 font-display text-2xl font-bold'>Audit</h3>
            <p className='m-0 leading-[1.55] text-[#1d1b26]/90'>We interview your team and map the manual work.</p>
          </div>

          <div className='flex flex-col gap-3'>
            <div className='flex items-center gap-3'>
              <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#1d1b26] bg-[#B7A6D3] font-display text-2xl font-extrabold text-[#1d1b26]'>
                2
              </div>
              <div className='flex-1 border-t-[3px] border-dashed border-[#1d1b26]' />
            </div>
            <div className='text-[13px] font-bold uppercase tracking-[0.08em] text-[#1d1b26]'>
              FREE · YOURS TO KEEP
            </div>
            <h3 className='m-0 font-display text-2xl font-bold'>Written roadmap</h3>
            <p className='m-0 leading-[1.55] text-[#1d1b26]/90'>What to automate first and what it should save.</p>
          </div>

          <div className='flex flex-col gap-3'>
            <div className='flex items-center gap-3'>
              <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#1d1b26] bg-[#E2775A] font-display text-2xl font-extrabold text-[#1d1b26]'>
                3
              </div>
              <svg aria-hidden='true' fill='#1d1b26' height='30' viewBox='0 0 30 30' width='30'>
                <path d='M15 3l3 8h8l-6.5 5 2.5 8-7-5-7 5 2.5-8L4 11h8z' />
              </svg>
            </div>
            <div className='text-[13px] font-bold uppercase tracking-[0.08em] text-[#1d1b26]'>2 TO 4 WEEKS</div>
            <h3 className='m-0 font-display text-2xl font-bold'>Build and rollout</h3>
            <p className='m-0 leading-[1.55] text-[#1d1b26]/90'>
              Senior engineers build it, review every line, and train your team.
            </p>
          </div>
        </div>

        <div className='flex flex-wrap items-center gap-5'>
          <a className='udc-btn' href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
            Book a free AI audit
          </a>
          <Link className='font-semibold text-[#1d1b26] hover:text-[#0D5F68]' href='/how-it-works'>
            What&apos;s included in the audit
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section className='udc-topo' id='proof'>
      <div className='relative mx-auto flex max-w-[1180px] flex-col gap-7 px-6 py-16 sm:py-20' id='portfolio'>
        <h2 className='m-0 font-display text-3xl font-bold tracking-[-0.01em] sm:text-[40px]'>Client results</h2>

        {/* Featured Trikin Capital panel */}
        <article className='udc-panel flex flex-wrap items-center gap-8 p-7 sm:p-9'>
          <div className='flex flex-1 basis-[440px] flex-col gap-3'>
            <div className='text-[13px] font-bold uppercase tracking-[0.08em] text-[#0D5F68]'>
              TRIKIN CAPITAL · FINANCE OPERATIONS
            </div>
            <h3 className='m-0 font-display text-2xl font-bold leading-[1.2] sm:text-[28px]'>
              From spreadsheet checks to software that checks every deal before money moves
            </h3>
            <p className='m-0 leading-[1.55] text-[#3a3546]'>
              Commission verification, exposure limits, dual approvals, automated ACH batch drafting, and remittance
              tracking.
            </p>
            <Link className='w-fit font-semibold text-[#0D5F68] hover:text-[#1d1b26]' href='/work/trikin-capital'>
              Read the case study
            </Link>
          </div>

          <div className='grid flex-1 basis-[300px] grid-cols-1 gap-4 sm:grid-cols-2'>
            <div className='rounded-xl border-2 border-[#1d1b26] bg-[#A8DCCB] p-5'>
              <div className='font-display text-[30px] font-extrabold leading-tight text-[#1d1b26]'>Zero</div>
              <div className='mt-1 text-sm leading-snug text-[#1d1b26]'>
                spreadsheet handoffs left before deal funding
              </div>
            </div>
            <div className='rounded-xl border-2 border-[#1d1b26] bg-[#F6CFA0] p-5'>
              <div className='font-display text-[30px] font-extrabold leading-tight text-[#1d1b26]'>100%</div>
              <div className='mt-1 text-sm leading-snug text-[#1d1b26]'>append-only audit trail</div>
            </div>
          </div>
        </article>

        {/* Secondary client result cards */}
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          <article className='udc-panel flex flex-col justify-between gap-4 p-6 sm:p-7'>
            <div className='flex flex-col gap-2'>
              <div className='text-[13px] font-bold uppercase tracking-[0.08em] text-[#0D5F68]'>
                THERAPY ANIMAL HUB · PAYOUTS
              </div>
              <h3 className='m-0 font-display text-xl font-bold leading-snug'>
                Daily provider and monthly affiliate payouts, reconciled automatically
              </h3>
              <p className='m-0 text-sm leading-[1.55] text-[#3a3546] sm:text-base'>
                Dry-run-by-default Stripe Connect payouts with distributed locks and a live drift monitor that catches
                dropped refund webhooks before month-end close.
              </p>
            </div>
            <Link
              className='w-fit text-sm font-semibold text-[#0D5F68] hover:text-[#1d1b26]'
              href='/work/therapyanimalhub-com'
            >
              Read the case study
            </Link>
          </article>

          <article className='udc-panel flex flex-col justify-between gap-4 p-6 sm:p-7'>
            <div className='flex flex-col gap-2'>
              <div className='text-[13px] font-bold uppercase tracking-[0.08em] text-[#0D5F68]'>
                WILEY · PROVISIONING &amp; SUPPORT
              </div>
              <h3 className='m-0 font-display text-xl font-bold leading-snug'>
                Four telecom and billing systems unified into one portal—and HelpScout retired
              </h3>
              <p className='m-0 text-sm leading-[1.55] text-[#3a3546] sm:text-base'>
                Single-screen carrier number ordering, E911, hardware setup, subscription billing, and Gemini-backed
                support running directly on the live customer database.
              </p>
            </div>
            <Link className='w-fit text-sm font-semibold text-[#0D5F68] hover:text-[#1d1b26]' href='/work/wiley'>
              Read the case study
            </Link>
          </article>
        </div>

        {/* Trusted-by strip with real SVG marks */}
        <div className='flex flex-col gap-4 pt-1'>
          <div className='text-[15px] font-medium text-[#3a3546]'>
            Also trusted by engineering teams at Adobe, Pluralsight and Wiley.
          </div>
          <div className='flex flex-wrap items-center gap-x-8 gap-y-4 text-[#1d1b26]/75'>
            <Link
              aria-label='Adobe Workfront case study'
              className='text-[#1d1b26]/75 no-underline transition-colors hover:text-[#1d1b26]'
              href='/work/adobe'
            >
              <AdobeSvg className='h-6 w-auto sm:h-7' viewBox='20 0 190 51' />
            </Link>
            <Link
              aria-label='Pluralsight case study'
              className='text-[#1d1b26]/75 no-underline transition-colors hover:text-[#1d1b26]'
              href='/work/pluralsight'
            >
              <PluralsightSvg className='h-6 w-auto sm:h-7' viewBox='22 0 288 51' />
            </Link>
            <Link
              aria-label='Wiley case study'
              className='text-[#1d1b26]/75 no-underline transition-colors hover:text-[#1d1b26]'
              href='/work/wiley'
            >
              <WileySvg className='h-6 w-auto sm:h-7' />
            </Link>
            <DomoSvg aria-label='Domo' className='h-6 w-auto sm:h-7' viewBox='22 9 118 33' />
            <RouteSvg aria-label='Route' className='h-6 w-auto sm:h-7' viewBox='19 10 185 33' />
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionsSection() {
  return (
    <section className='border-y-2 border-[#1d1b26] bg-[#FFF8EC]' id='solutions'>
      <div className='mx-auto flex max-w-[1180px] flex-col gap-7 px-6 py-16 sm:py-20'>
        <h2 className='m-0 font-display text-3xl font-bold tracking-[-0.01em] sm:text-[40px]'>
          Find your starting point
        </h2>

        <div className='grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-5'>
          {SOLUTION_CARDS.map((card) => (
            <Link
              className={`udc-panel-sm ${card.bgClass} flex flex-col gap-1.5 p-5 text-[#1d1b26] no-underline transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:text-[#1d1b26] hover:shadow-[6px_6px_0_#1d1b26]`}
              href={card.href}
              key={card.href}
            >
              <span className='text-xs font-bold uppercase tracking-[0.08em] text-[#1d1b26]/80'>{card.category}</span>
              <span className='font-display text-[19px] font-bold leading-snug text-[#1d1b26]'>{card.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamAndGuidesSection() {
  return (
    <section className='udc-topo udc-topo-l' id='guides'>
      <div className='relative mx-auto flex max-w-[1180px] flex-wrap items-start gap-10 px-6 py-16 sm:py-20 lg:gap-12'>
        <div className='flex flex-1 basis-[380px] flex-col gap-5'>
          <div className='flex flex-col gap-3'>
            <h2 className='m-0 font-display text-3xl font-bold sm:text-[32px]'>Senior engineers, not an agency</h2>
            <p className='m-0 leading-[1.55] text-[#3a3546]'>
              Based in Draper and Salt Lake City. A small senior team that scopes honestly and tells you when
              off-the-shelf software is the better buy.
            </p>
            <Link
              className='w-fit font-semibold text-[#0D5F68] hover:text-[#1d1b26]'
              href='/utah-custom-software-comparison'
            >
              Compare in-house, agency and UtahDevCo
            </Link>
          </div>

          <figure className='udc-panel-sm m-0 max-w-[300px] overflow-hidden'>
            <NextImage
              alt='Chris Esplin, founder of UtahDevCo'
              className='block aspect-square w-full object-cover'
              height={1440}
              sizes='(max-width: 768px) 300px, 300px'
              src='/images/redesign/chris-esplin-headshot.webp'
              width={1440}
            />
            <figcaption className='flex items-center justify-between gap-2 border-t-2 border-[#1d1b26] bg-[#FFF8EC] px-4 py-2.5 text-xs font-semibold text-[#1d1b26]'>
              <span>Chris Esplin · Founder</span>
              <span className='text-[#0D5F68]'>Draper, UT</span>
            </figcaption>
          </figure>
        </div>

        <div className='flex flex-1 basis-[340px] flex-col gap-4'>
          <h2 className='m-0 font-display text-3xl font-bold sm:text-[32px]'>Field guides</h2>
          <div className='flex flex-col gap-3'>
            {FIELD_GUIDES.map((guide) => (
              <Link
                className='udc-panel-sm flex flex-col gap-1 p-4.5 text-[#1d1b26] no-underline transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FFF8EC] hover:text-[#1d1b26] hover:shadow-[6px_6px_0_#1d1b26]'
                href={guide.href}
                key={guide.href}
              >
                <span className='font-display text-lg font-bold text-[#0D5F68]'>{guide.title}</span>
                <span className='text-sm leading-snug text-[#3a3546]'>{guide.subtitle}</span>
              </Link>
            ))}
          </div>
          <Link className='mt-1 w-fit text-sm font-semibold text-[#0D5F68] hover:text-[#1d1b26]' href='/guides'>
            View all engineering guides
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className='udc-topo udc-topo-dark border-t-2 border-[#1d1b26] bg-[#1d1b26] text-[#FBE7C6]' id='cta'>
      <div className='relative mx-auto flex max-w-[1180px] flex-col items-start gap-5 px-6 py-20 sm:py-22'>
        <h2 className='m-0 max-w-[760px] font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.01em] text-[#FBE7C6] sm:text-[46px]'>
          Find out what your team could stop doing by hand
        </h2>
        <p className='m-0 max-w-[620px] text-lg text-[#e9dcc4]'>
          A free audit and written roadmap. No obligation to build with us.
        </p>
        <a
          className='udc-btn udc-btn-dark mt-1'
          href={CONSTANTS.META.BOOKING_URL}
          rel='noopener noreferrer'
          target='_blank'
        >
          Book a free AI audit
        </a>
        <Link
          className='font-semibold text-[#A8DCCB] hover:text-[#FBE7C6]'
          href='/ai-readiness'
          id='quiz'
        >
          Or take the 2-minute AI readiness quiz
        </Link>
      </div>
    </section>
  );
}
