'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { CONSTANTS } from '../../constants';

const INTEGRATION_LINKS = [
  {
    href: '/integrations/quickbooks-ai',
    title: 'QuickBooks AI',
    subtitle: 'PDF bills, payouts, and reconciliation',
  },
  {
    href: '/integrations/servicetitan-ai',
    title: 'ServiceTitan & Jobber AI',
    subtitle: 'Field-to-accounting & PO matching',
  },
  {
    href: '/integrations/netsuite-erp-pdf-ai',
    title: 'NetSuite & ERP PDF AI',
    subtitle: 'PO, BOL, and 3-way AP extraction',
  },
  {
    href: '/guides/automating-bank-portals-without-apis',
    title: 'No-API Bank & Vendor Portals',
    subtitle: 'Guarded browser automation',
  },
];

const INDUSTRY_LINKS = [
  {
    href: '/industries/home-services',
    title: 'Home Services',
    subtitle: 'HVAC, plumbing, electrical, roofing',
  },
  {
    href: '/industries/wholesale-distribution',
    title: 'Wholesale & Distribution',
    subtitle: 'Order entry and ERP sync',
  },
  {
    href: '/guides/beyond-chatgpt-logins',
    title: 'Beyond ChatGPT Logins',
    subtitle: 'Integrated workforce AI',
  },
  {
    href: '/utah-custom-software-comparison',
    title: 'In-House vs Agency vs UtahDevCo',
    subtitle: 'Side-by-side comparison',
  },
];

type OpenMenu = 'integrations' | 'industries' | null;

export function Header() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenu) return;

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  return (
    <header className='relative z-40 w-full bg-black text-[#FBE7C6]'>
      <div
        className='mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-7 gap-y-3 px-6 py-3.5'
        ref={navRef}
      >
        <Link className='shrink-0 no-underline' href='/'>
          <Image
            alt='UtahDevCo'
            className='block'
            height={30}
            priority
            src='/images/logos/udc-background-logo.png'
            style={{ width: 'auto', height: '30px' }}
            width={192}
          />
        </Link>

        <nav
          aria-label='Main'
          className='flex flex-1 flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium min-w-[260px]'
        >
          <div className='relative'>
            <button
              aria-expanded={openMenu === 'integrations'}
              aria-haspopup='true'
              className='inline-flex cursor-pointer items-center gap-1 text-[#FBE7C6] transition-colors hover:text-[#3FB8C2]'
              onClick={() => setOpenMenu((prev) => (prev === 'integrations' ? null : 'integrations'))}
              type='button'
            >
              Integrations
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${openMenu === 'integrations' ? 'rotate-180' : ''}`}
              />
            </button>

            {openMenu === 'integrations' ? (
              <div className='fixed left-4 right-4 top-20 z-50 rounded-2xl border-2 border-[#1d1b26] bg-[#FFF8EC] p-4 text-[#1d1b26] shadow-[6px_6px_0_#1d1b26] sm:absolute sm:left-0 sm:right-auto sm:top-full sm:mt-3 sm:w-[320px]'>
                <span className='mb-2 block px-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D5F68]'>
                  By Platform
                </span>
                <div className='flex flex-col gap-1'>
                  {INTEGRATION_LINKS.map((item) => (
                    <Link
                      className='flex flex-col rounded-xl px-2.5 py-2 text-[#1d1b26] no-underline transition-colors hover:bg-[#A8DCCB]/50 hover:text-[#1d1b26]'
                      href={item.href}
                      key={item.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className='font-display text-sm font-bold'>{item.title}</span>
                      <span className='text-xs text-[#3a3546]'>{item.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className='relative'>
            <button
              aria-expanded={openMenu === 'industries'}
              aria-haspopup='true'
              className='inline-flex cursor-pointer items-center gap-1 text-[#FBE7C6] transition-colors hover:text-[#3FB8C2]'
              onClick={() => setOpenMenu((prev) => (prev === 'industries' ? null : 'industries'))}
              type='button'
            >
              Industries
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${openMenu === 'industries' ? 'rotate-180' : ''}`}
              />
            </button>

            {openMenu === 'industries' ? (
              <div className='fixed left-4 right-4 top-20 z-50 rounded-2xl border-2 border-[#1d1b26] bg-[#FFF8EC] p-4 text-[#1d1b26] shadow-[6px_6px_0_#1d1b26] sm:absolute sm:left-0 sm:right-auto sm:top-full sm:mt-3 sm:w-[320px]'>
                <span className='mb-2 block px-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D5F68]'>
                  By Business
                </span>
                <div className='flex flex-col gap-1'>
                  {INDUSTRY_LINKS.map((item) => (
                    <Link
                      className='flex flex-col rounded-xl px-2.5 py-2 text-[#1d1b26] no-underline transition-colors hover:bg-[#F6CFA0]/60 hover:text-[#1d1b26]'
                      href={item.href}
                      key={item.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className='font-display text-sm font-bold'>{item.title}</span>
                      <span className='text-xs text-[#3a3546]'>{item.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <Link className='text-[#FBE7C6] no-underline transition-colors hover:text-[#3FB8C2]' href='/#proof'>
            Client results
          </Link>
          <Link className='text-[#FBE7C6] no-underline transition-colors hover:text-[#3FB8C2]' href='/how-it-works'>
            How it works
          </Link>
          <Link className='text-[#FBE7C6] no-underline transition-colors hover:text-[#3FB8C2]' href='/guides'>
            Guides
          </Link>
        </nav>

        <a
          className='udc-btn !min-h-[44px] !border-[#3FB8C2] !px-5 !text-[15px] !shadow-none hover:!translate-none hover:!shadow-none'
          href={CONSTANTS.META.BOOKING_URL}
          rel='noopener noreferrer'
          target='_blank'
        >
          Book a free AI audit
        </a>
      </div>
    </header>
  );
}
