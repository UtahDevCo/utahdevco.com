'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const PLATFORM_LINKS = [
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

const BUSINESS_LINKS = [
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
    href: '/guides/free-ai-audit-utah',
    title: 'Free Utah AI Audit',
    subtitle: '3 to 5 day stack walkthrough',
  },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <header className='relative z-40 flex flex-col md:flex-row items-center justify-between gap-3 py-3 px-4 sm:px-6 bg-secondary text-secondary-foreground w-full'>
      <Link className='no-underline shrink-0' href='/'>
        <Image alt='UtahDevCo Logo' height={30} src='/images/logos/udc-background-logo.png' width={192} />
      </Link>
      <nav
        aria-label='Primary navigation'
        className='flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2 text-xs sm:text-sm font-medium'
      >
        <Link className='no-underline hover:underline' href='/ai-readiness'>
          AI Quiz
        </Link>

        <div className='relative' ref={menuRef}>
          <button
            aria-expanded={open}
            aria-haspopup='true'
            className='inline-flex items-center gap-1 cursor-pointer hover:underline'
            onClick={() => setOpen((prev) => !prev)}
            type='button'
          >
            Solutions
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>

          {open ? (
            <div className='fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 top-24 sm:top-full sm:mt-3 sm:w-[540px] rounded-md border-2 border-neutral-900 bg-white text-neutral-950 shadow-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 z-50'>
              <div className='flex flex-col gap-3'>
                <span className='text-[11px] font-bold uppercase tracking-widest text-neutral-500'>By Platform</span>
                <div className='flex flex-col gap-2.5'>
                  {PLATFORM_LINKS.map((item) => (
                    <Link
                      className='flex flex-col no-underline rounded-md p-2 -mx-2 hover:bg-neutral-100'
                      href={item.href}
                      key={item.href}
                      onClick={() => setOpen(false)}
                    >
                      <span className='text-sm font-bold text-neutral-950'>{item.title}</span>
                      <span className='text-xs text-neutral-600'>{item.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className='flex flex-col gap-3'>
                <span className='text-[11px] font-bold uppercase tracking-widest text-neutral-500'>By Business</span>
                <div className='flex flex-col gap-2.5'>
                  {BUSINESS_LINKS.map((item) => (
                    <Link
                      className='flex flex-col no-underline rounded-md p-2 -mx-2 hover:bg-neutral-100'
                      href={item.href}
                      key={item.href}
                      onClick={() => setOpen(false)}
                    >
                      <span className='text-sm font-bold text-neutral-950'>{item.title}</span>
                      <span className='text-xs text-neutral-600'>{item.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <Link className='no-underline hover:underline' href='/how-it-works'>
          How It Works
        </Link>
        <Link className='no-underline hover:underline' href='/guides'>
          Guides
        </Link>
        <Link className='no-underline hover:underline' href='/utah-custom-software-comparison'>
          Compare
        </Link>
        <Link className='no-underline hover:underline' href='/#portfolio'>
          Work
        </Link>
      </nav>
    </header>
  );
}
