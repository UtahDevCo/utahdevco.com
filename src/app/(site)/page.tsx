import clsx from 'clsx';
import type { Metadata } from 'next';
import { Righteous } from 'next/font/google';
import NextImage from 'next/image';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getDocuments } from 'outstatic/server';

import { BrandLogos } from '@/components/brand-logos';
import { ContactDrawer } from '@/components/contact-drawer';
import { Corners } from '@/components/corners';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ReadMore } from '@/components/read-more';
import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../constants';

const righteous = Righteous({ subsets: ['latin'], weight: '400' });

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <main className='flex flex-col gap-10 items-center min-h-screen max-w-viewport w-screen border-solid border-l-primary border-r-primary'>
      <Header />
      <FirstHero />
      <AuditOverview />
      <IndustryTracks />
      <Heroes />
      <CTA />
      <Portfolio />
      <Footer />
    </main>
  );
}

function FirstHero() {
  return (
    <section className='flex flex-col items-center justify-center gap-6 pt-6 sm:pt-10 pb-6 px-4 w-full max-w-4xl text-center'>
      <p className='text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-600'>
        Draper and Salt Lake City, Utah. Practical AI integration and custom software.
      </p>
      <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold border-2 border-primary-foreground rounded-xs py-3 px-4 leading-tight'>
        Put AI inside the software your team already uses.
        <br />
        Start with a free AI audit.
      </h1>
      <p className='text-base sm:text-lg md:text-xl text-neutral-800 max-w-2xl'>
        UtahDevCo helps Utah businesses integrate LLMs and custom automation directly into QuickBooks, ServiceTitan,
        CRMs, ERPs, spreadsheets, and vendor portals. Every engagement starts with a free AI audit so you see exactly
        where AI fits before you spend a dollar.
      </p>
      <div className='flex flex-col sm:flex-row gap-4 pt-2'>
        <Button asChild className='w-56 md:text-base md:py-6 no-underline' variant='cta'>
          <a href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
            Book your free AI audit
          </a>
        </Button>
        <Button asChild className='w-56 md:text-base md:py-6 no-underline' variant='outline'>
          <Link href='/how-it-works'>See how the audit works</Link>
        </Button>
      </div>
    </section>
  );
}

function AuditOverview() {
  return (
    <section className='w-full px-4 sm:px-6 max-w-5xl'>
      <div className='border-2 border-secondary rounded-md p-6 sm:p-8 flex flex-col gap-6'>
        <div className='flex flex-col gap-2'>
          <h2 className='text-2xl sm:text-3xl font-bold'>How the free AI audit works</h2>
          <p className='text-sm sm:text-base text-neutral-700'>
            Handing out ChatGPT logins rarely sticks. Real AI adoption happens when LLMs connect directly to the tools
            and data your staff already open every morning.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
          <div className='flex flex-col gap-2 p-4 rounded-md bg-neutral-50 border border-neutral-200'>
            <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>Step 1: Free</span>
            <h3 className='text-lg font-bold'>AI and workflow audit</h3>
            <p className='text-sm text-neutral-700'>
              We sit down with your team, inspect your existing software stack, and find the manual copy-pasting, PDF
              entry, and disconnected processes slowing people down.
            </p>
          </div>

          <div className='flex flex-col gap-2 p-4 rounded-md bg-neutral-50 border border-neutral-200'>
            <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>Step 2: Written roadmap</span>
            <h3 className='text-lg font-bold'>Concrete recommendations</h3>
            <p className='text-sm text-neutral-700'>
              You get a clear plan showing where LLMs and automation can plug straight into your current tools, plus a
              tailored proposal if you want us to build it.
            </p>
          </div>

          <div className='flex flex-col gap-2 p-4 rounded-md bg-neutral-50 border border-neutral-200'>
            <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>Step 3: 2 to 4 weeks</span>
            <h3 className='text-lg font-bold'>Build and team rollout</h3>
            <p className='text-sm text-neutral-700'>
              Senior engineers build the integrations, internal tools, and document pipelines, then roll them out
              directly with your staff so adoption actually sticks.
            </p>
          </div>
        </div>

        <div className='flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-200 text-sm'>
          <p className='text-neutral-700'>
            Best fit: established Utah businesses whose teams already run on QuickBooks, CRMs, ERPs, or industry portals.
          </p>
          <Link className='font-bold' href='/how-it-works'>
            Read what is included in the audit
          </Link>
        </div>
      </div>
    </section>
  );
}

function IndustryTracks() {
  return (
    <section className='w-full px-4 sm:px-6 max-w-5xl flex flex-col gap-5'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-2xl sm:text-3xl font-bold'>Built for established Utah businesses</h2>
        <p className='text-sm sm:text-base text-neutral-700'>
          We work across Utah operations teams, with deep playbooks in home services and wholesale distribution.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <article className='flex flex-col justify-between gap-4 p-6 rounded-md border-2 border-neutral-900 bg-white'>
          <div className='flex flex-col gap-2'>
            <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>
              HVAC, Plumbing, Electrical, Roofing
            </span>
            <h3 className='text-xl sm:text-2xl font-bold'>Home services AI and back-office automation</h3>
            <p className='text-sm sm:text-base text-neutral-700'>
              Stop double-entering data between ServiceTitan or Jobber and QuickBooks, extract supplier PDFs
              automatically, and cut manual dispatch and estimate follow-up.
            </p>
          </div>
          <Link className='font-bold text-sm sm:text-base' href='/industries/home-services'>
            See home services AI workflows
          </Link>
        </article>

        <article className='flex flex-col justify-between gap-4 p-6 rounded-md border-2 border-neutral-900 bg-white'>
          <div className='flex flex-col gap-2'>
            <span className='text-xs font-bold uppercase tracking-wider text-neutral-500'>
              Wholesale, Distribution, Light Manufacturing
            </span>
            <h3 className='text-xl sm:text-2xl font-bold'>Wholesale and distribution AI workflows</h3>
            <p className='text-sm sm:text-base text-neutral-700'>
              Stop paying office staff to re-key PDF purchase orders, bills of lading, and vendor invoices. We connect
              LLMs, your ERP, QuickBooks, and spreadsheets into one auditable pipeline.
            </p>
          </div>
          <Link className='font-bold text-sm sm:text-base' href='/industries/wholesale-distribution'>
            See wholesale and distribution workflows
          </Link>
        </article>
      </div>
    </section>
  );
}

async function Heroes() {
  const heroes = await getDocuments('heroes', ['title', 'content']);

  return (
    <section
      className='flex flex-col bg-secondary w-full'
      style={{
        backgroundImage: `url(/_next/image?url=${encodeURIComponent('/images/graphics/topomap-repeat-white-50.png')}&w=256&q=100)`,
      }}
    >
      <div className='flex flex-col items-start justify-start p-4 mx-5 mt-5 gap-2 bg-primary rounded-md height-full'>
        <h2 className='text-center text-2xl sm:text-3xl font-bold py-1 px-0 w-full'>
          Based in Draper and Salt Lake City, Utah
          <br />
          Senior engineering without agency bloat
        </h2>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-5 p-5'>
        {heroes.map((hero) => (
          <div
            className='flex flex-col items-start justify-start p-4 gap-2 bg-primary rounded-md h-full'
            key={hero.title}
          >
            <h3 className='text-2xl sm:text-3xl font-bold py-1 px-0'>{hero.title}</h3>
            <div className='flex flex-col gap-4 text-sm sm:text-base'>
              <MDXRemote source={hero.content} />
            </div>
          </div>
        ))}
      </div>

      <BrandLogos />
    </section>
  );
}

function CTA() {
  return (
    <section className='flex flex-col items-center justify-center gap-8 py-5 sm:py-8 px-4'>
      <div className='flex flex-col items-center justify-center gap-4 text-center max-w-2xl'>
        <h2 className='text-2xl sm:text-3xl md:text-5xl font-bold py-1 px-2'>Start with a free AI audit</h2>
        <p className='text-sm sm:text-lg md:text-xl text-neutral-800'>
          Show us the software, spreadsheets, and repetitive tasks slowing your team down. We will map out practical
          ways to wire LLMs and automation directly into your existing tools.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 md:gap-8 py-4'>
          <ContactDrawer
            trigger={
              <Button className='w-48 sm:w-52 md:text-lg md:py-6 cursor-pointer' type='button' variant='default'>
                Request free AI audit
              </Button>
            }
          />
          <Button asChild className='w-48 sm:w-52 md:text-lg md:py-6 no-underline' variant='cta'>
            <a href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
              Schedule a 20-min call
            </a>
          </Button>
        </div>
        <p className='text-xs sm:text-sm text-neutral-600'>
          Weighing an in-house hire against a traditional dev agency or UtahDevCo?{' '}
          <Link className='font-bold text-neutral-900' href='/utah-custom-software-comparison'>
            Read our side-by-side comparison
          </Link>
        </p>
      </div>
    </section>
  );
}

async function Portfolio() {
  const portfolioProjects = await getDocuments('portfolio-projects', ['title', 'slug', 'coverImage', 'content']);

  return (
    <section
      className='flex flex-col items-center justify-center gap-10 w-full py-6 sm:py-8 px-4 bg-secondary text-secondary-foreground'
      id='portfolio'
    >
      <h2 className={clsx(righteous.className, 'text-4xl sm:text-6xl font-bold pt-2 px-2')}>Portfolio</h2>
      {portfolioProjects.map((project) => {
        const slug = project.slug as string;
        return (
          <article
            className='relative flex flex-col sm:flex-row bg-primary text-primary-foreground rounded-md p-8 sm:p-12 gap-8 sm:gap-10 w-full'
            key={slug}
          >
            <Corners className='' />

            <div className='relative z-10 flex flex-col items-center gap-4 min-w-[200px]'>
              <h3 className='text-center text-lg font-bold'>{project.title}</h3>
              <NextImage alt={project.title} height={100} src={project.coverImage as string} width={100} />
              <Link className='text-sm font-bold' href={`/work/${slug}`}>
                Full case study
              </Link>
            </div>
            <ReadMore className='mdx relative z-10 flex flex-col gap-4 w-full' maxHeight={200}>
              <MDXRemote source={project.content} />
            </ReadMore>
          </article>
        );
      })}
    </section>
  );
}
