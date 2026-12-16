import NextImage from 'next/image';
import Link from 'next/link';

import { ContactDrawer } from '@/components/contact-drawer';

import { CONSTANTS } from '../../constants';

export function Footer() {
  return (
    <footer className='w-full border-t-2 border-[#1d1b26] bg-[#FBF1DE] text-[#1d1b26]'>
      <div className='mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-6 py-8 text-sm'>
        <div className='flex items-center gap-4'>
          <Link className='shrink-0 no-underline' href='/'>
            <NextImage
              alt='UtahDevCo'
              className='block h-16 w-16 rounded-[10px] border-2 border-[#1d1b26] bg-white'
              height={64}
              src='/images/logos/udc-inverse-background-square.png'
              width={64}
            />
          </Link>
          <div className='flex flex-col gap-0.5 leading-snug'>
            <span className='font-medium text-[#1d1b26]'>Draper / Salt Lake City, Utah</span>
            <ContactDrawer
              trigger={
                <button
                  className='w-fit cursor-pointer text-left font-medium text-[#0D5F68] underline underline-offset-3 hover:text-[#1d1b26]'
                  type='button'
                >
                  {CONSTANTS.META.CONTACT_EMAIL}
                </button>
              }
            />
          </div>
        </div>

        <nav aria-label='Footer navigation' className='flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-medium'>
          <Link href='/ai-readiness'>AI Quiz</Link>
          <Link href='/how-it-works'>How It Works</Link>
          <Link href='/integrations/quickbooks-ai'>QuickBooks AI</Link>
          <Link href='/integrations/servicetitan-ai'>ServiceTitan AI</Link>
          <Link href='/integrations/netsuite-erp-pdf-ai'>ERP PDF AI</Link>
          <Link href='/guides'>Guides</Link>
          <Link href='/utah-custom-software-comparison'>Compare</Link>
        </nav>

        <div className='text-sm text-[#3a3546]'>
          Founded by{' '}
          <a
            className='font-semibold text-[#0D5F68] hover:text-[#1d1b26]'
            href='https://www.chrisesplin.com'
            rel='noopener noreferrer'
            target='_blank'
          >
            Chris Esplin
          </a>
        </div>
      </div>
    </footer>
  );
}
