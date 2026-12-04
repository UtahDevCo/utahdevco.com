'use client';

import { ArrowLeft, ArrowRight, Check, RotateCcw, Send } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';

import { Button } from '@/components/ui/button';

import { CONSTANTS } from '../../../../constants';

type TeamSize = '1-9' | '10-25' | '26-100' | '100+';
type ManualHours = 'under-5' | '5-15' | '15-30' | '30+';
type AiUsage = 'none' | 'chat-tabs' | 'basic-scripts' | 'integrated';
type Bottleneck = 'pdfs' | 'multi-system' | 'payouts' | 'no-api-portals' | 'support';
type Champion = 'owner-gm' | 'ops-finance' | 'it-eng' | 'unsure';

type Answers = {
  teamSize: TeamSize | null;
  tools: string[];
  manualHours: ManualHours | null;
  aiUsage: AiUsage | null;
  bottleneck: Bottleneck | null;
  champion: Champion | null;
};

type Option<T extends string> = {
  value: T;
  label: string;
  helper?: string;
};

const TEAM_SIZE_OPTIONS: Option<TeamSize>[] = [
  { value: '1-9', label: '1 to 9 people' },
  { value: '10-25', label: '10 to 25 people' },
  { value: '26-100', label: '26 to 100 people' },
  { value: '100+', label: '100+ people' },
];

const TOOL_OPTIONS = [
  'QuickBooks',
  'ServiceTitan / Jobber',
  'ERP (NetSuite, Fishbowl, Epicor, etc.)',
  'CRM (HubSpot, Salesforce, GoHighLevel)',
  'Spreadsheets (Excel / Google Sheets)',
  'Bank, supplier, or warranty portals',
];

const MANUAL_HOURS_OPTIONS: Option<ManualHours>[] = [
  { value: 'under-5', label: 'Under 5 hours a week', helper: 'Mostly minor admin tasks' },
  { value: '5-15', label: '5 to 15 hours a week', helper: 'Noticeable drag on one or two staff members' },
  { value: '15-30', label: '15 to 30 hours a week', helper: 'Roughly half a full-time role spent on copy-paste work' },
  { value: '30+', label: '30+ hours a week', helper: 'One or more full-time roles acting as human glue' },
];

const AI_USAGE_OPTIONS: Option<AiUsage>[] = [
  { value: 'none', label: 'Not using AI yet', helper: 'Everything is handled manually or with standard software' },
  {
    value: 'chat-tabs',
    label: 'Individual ChatGPT or Claude logins',
    helper: 'Staff occasionally paste text or files into a chat window',
  },
  {
    value: 'basic-scripts',
    label: 'Some Zapier flows or ad-hoc scripts',
    helper: 'Basic automations exist, though edge cases still break',
  },
  {
    value: 'integrated',
    label: 'LLMs wired into our internal tools and data',
    helper: 'AI runs inside real workflows with human review steps',
  },
];

const BOTTLENECK_OPTIONS: Option<Bottleneck>[] = [
  { value: 'pdfs', label: 'Typing numbers out of PDFs, POs, or invoices' },
  { value: 'multi-system', label: 'Copying data between multiple software systems' },
  { value: 'payouts', label: 'Calculating commissions, payouts, or job costing in spreadsheets' },
  { value: 'no-api-portals', label: 'Logging into bank, tax, or vendor portals with no API' },
  { value: 'support', label: 'Answering repeat customer or internal support questions' },
];

const CHAMPION_OPTIONS: Option<Champion>[] = [
  { value: 'owner-gm', label: 'Owner or General Manager' },
  { value: 'ops-finance', label: 'Operations or Finance lead' },
  { value: 'it-eng', label: 'Internal IT or engineering team' },
  { value: 'unsure', label: 'Still figuring out who owns it' },
];

const TOTAL_STEPS = 6;

type Recommendation = {
  title: string;
  body: string;
  guideHref?: string;
  guideLabel?: string;
};

type Evaluation = {
  score: number;
  stageLabel: string;
  stageSummary: string;
  opportunityNote: string;
  recommendations: Recommendation[];
};

function evaluateAnswers(answers: Answers): Evaluation {
  let score = 10;

  // AI maturity is the biggest driver of the readiness score.
  if (answers.aiUsage === 'none') score += 5;
  if (answers.aiUsage === 'chat-tabs') score += 22;
  if (answers.aiUsage === 'basic-scripts') score += 44;
  if (answers.aiUsage === 'integrated') score += 68;

  // Lower manual glue means tighter integration already exists.
  if (answers.manualHours === 'under-5') score += 16;
  if (answers.manualHours === '5-15') score += 10;
  if (answers.manualHours === '15-30') score += 4;
  if (answers.manualHours === '30+') score += 0;

  // Clear executive or ops ownership raises execution readiness.
  if (answers.champion === 'owner-gm' || answers.champion === 'ops-finance') score += 6;
  if (answers.champion === 'it-eng') score += 5;
  if (answers.champion === 'unsure') score += 1;

  score = Math.min(100, Math.max(10, score));

  let stageLabel = 'Stage 1: Manual Glue';
  let stageSummary =
    'Your team is still carrying the weight of moving data by hand between tools. The upside is huge because you can skip fragile workarounds and wire LLMs straight into your daily workflow.';

  if (score >= 30 && score < 55) {
    stageLabel = 'Stage 2: Chat-Tab AI';
    stageSummary =
      'Buying standalone ChatGPT or Claude logins is a common first step, and most companies stall here. Productivity jumps when AI connects directly to your accounting, CRM, ERP, and documents inside the screens staff already open.';
  } else if (score >= 55 && score < 80) {
    stageLabel = 'Stage 3: Partial Automation';
    stageSummary =
      'You have started connecting tools with scripts or off-the-shelf connectors, yet manual exceptions and disconnected portals still eat up staff hours. Closing those gaps with senior-engineered LLM pipelines will recover that time cleanly.';
  } else if (score >= 80) {
    stageLabel = 'Stage 4: Integrated Workforce AI';
    stageSummary =
      'You are ahead of almost every business in Utah. Your next wins come from hardening edge cases, adding audit trails and drift monitors on financial paths, and retiring expensive seat-based SaaS.';
  }

  let opportunityNote =
    'Even a few hours of repetitive weekly admin adds up over a year. A quick audit will show whether an off-the-shelf tweak or a focused integration makes the most sense.';
  if (answers.manualHours === '5-15') {
    opportunityNote =
      'At 5 to 15 hours a week of manual glue, your team is losing roughly 250 to 750 hours a year to work software can handle automatically.';
  } else if (answers.manualHours === '15-30') {
    opportunityNote =
      'At 15 to 30 hours a week, you are paying for roughly half a full-time role just to copy data and reconcile spreadsheets. That is prime territory for a 2 to 4 week integrated AI build.';
  } else if (answers.manualHours === '30+') {
    opportunityNote =
      'At 30+ hours a week, manual data entry is costing you one or more full-time salaries every year and slowing down growth. You are an ideal candidate for a free AI audit.';
  }

  const recommendations: Recommendation[] = [];

  if (answers.bottleneck === 'pdfs') {
    recommendations.push({
      title: 'Replace manual PDF typing with an exception review queue',
      body: 'Use OCR and multi-model LLM extraction with an automated confidence check. Your staff stops typing forms from scratch and only reviews the few fields the system flags.',
      guideHref: '/integrations/netsuite-erp-pdf-ai',
      guideLabel: 'See how our ERP PDF pipeline works',
    });
  } else if (answers.bottleneck === 'no-api-portals') {
    recommendations.push({
      title: 'Automate no-API portals with human-in-the-loop drafting',
      body: 'You do not have to wait for a regional bank or vendor to ship an API. A guarded browser bot can draft batches and sync statuses back to your ledger while a human keeps final approval.',
      guideHref: '/guides/automating-bank-portals-without-apis',
      guideLabel: 'Read our bank portal automation guide',
    });
  } else if (answers.bottleneck === 'payouts') {
    recommendations.push({
      title: 'Move commission and payout math out of spreadsheets',
      body: 'Replace fragile Excel tabs with deterministic code, integer-cent math, and automated drift monitors so refunds and adjustments never cause month-end surprises.',
      guideHref: '/guides/automated-payouts-and-payment-reconciliation',
      guideLabel: 'Read our payout reconciliation guide',
    });
  } else if (answers.bottleneck === 'support') {
    recommendations.push({
      title: 'Connect AI support straight to your live database',
      body: 'Instead of paying per-seat fees for a disconnected help desk, build retrieval-backed AI directly on top of your vetted docs and customer records.',
      guideHref: '/guides/replacing-expensive-saas-with-custom-workflows',
      guideLabel: 'Read how we replaced HelpScout for Wiley',
    });
  } else {
    recommendations.push({
      title: 'Put one custom workflow layer over your existing tools',
      body: 'Keep QuickBooks, ServiceTitan, and your core CRM or ERP. Build a thin integration layer that turns multi-tab copy-pasting into a single reviewable action.',
    });
  }

  if (answers.aiUsage === 'none' || answers.aiUsage === 'chat-tabs') {
    recommendations.push({
      title: 'Move AI out of browser tabs and into your real stack',
      body:
        answers.tools.length > 0
          ? `Connect LLMs directly to ${answers.tools.slice(0, 3).join(', ')} so employees use AI inside the screens they already open every morning.`
          : 'Connect LLMs directly to your existing accounting, CRM, and document workflows so adoption sticks without constant prompting reminders.',
    });
  } else {
    recommendations.push({
      title: 'Add senior engineering guardrails before scaling automation',
      body: 'Keep human approval on money movement, log every automated decision, and add read-only drift checks so silent errors never reach your books.',
    });
  }

  recommendations.push({
    title: 'Start with a free AI audit before buying new software',
    body: 'We will shadow your team for a few days, map your exact stack, and hand you a written roadmap you can keep even if you build it yourself.',
  });

  return {
    score,
    stageLabel,
    stageSummary,
    opportunityNote,
    recommendations,
  };
}

function formatScorecardMessage(answers: Answers, evaluation: Evaluation): string {
  const teamLabel = TEAM_SIZE_OPTIONS.find((o) => o.value === answers.teamSize)?.label || 'Not answered';
  const hoursLabel = MANUAL_HOURS_OPTIONS.find((o) => o.value === answers.manualHours)?.label || 'Not answered';
  const aiLabel = AI_USAGE_OPTIONS.find((o) => o.value === answers.aiUsage)?.label || 'Not answered';
  const bottleneckLabel = BOTTLENECK_OPTIONS.find((o) => o.value === answers.bottleneck)?.label || 'Not answered';
  const championLabel = CHAMPION_OPTIONS.find((o) => o.value === answers.champion)?.label || 'Not answered';

  return [
    'AI Readiness Quiz Submission',
    `Score: ${evaluation.score}/100 (${evaluation.stageLabel})`,
    '',
    `Team size: ${teamLabel}`,
    `Core tools: ${answers.tools.length > 0 ? answers.tools.join(', ') : 'None selected'}`,
    `Weekly manual glue: ${hoursLabel}`,
    `Current AI usage: ${aiLabel}`,
    `Biggest bottleneck: ${bottleneckLabel}`,
    `Project champion: ${championLabel}`,
  ].join('\n');
}

export function AiReadinessQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    teamSize: null,
    tools: [],
    manualHours: null,
    aiUsage: null,
    bottleneck: null,
    champion: null,
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isComplete = step >= TOTAL_STEPS;
  const evaluation = isComplete ? evaluateAnswers(answers) : null;

  function selectSingle<K extends 'teamSize' | 'manualHours' | 'aiUsage' | 'bottleneck' | 'champion'>(
    key: K,
    value: Answers[K]
  ) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((prev) => prev + 1);
  }

  function toggleTool(tool: string) {
    setAnswers((prev) => {
      const exists = prev.tools.includes(tool);
      return {
        ...prev,
        tools: exists ? prev.tools.filter((item) => item !== tool) : [...prev.tools, tool],
      };
    });
  }

  function handleReset() {
    setAnswers({
      teamSize: null,
      tools: [],
      manualHours: null,
      aiUsage: null,
      bottleneck: null,
      champion: null,
    });
    setStep(0);
    setSubmitStatus('idle');
    setErrorMessage('');
  }

  async function handleLeadSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!evaluation) return;

    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          referralSource: 'AI Readiness Quiz (/ai-readiness)',
          message: formatScorecardMessage(answers, evaluation),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setSubmitStatus('error');
        setErrorMessage(
          data.error || `Could not send your scorecard right now. Email ${CONSTANTS.META.CONTACT_EMAIL} directly.`
        );
        return;
      }

      setSubmitStatus('sent');
    } catch {
      setSubmitStatus('error');
      setErrorMessage(`Network error. Email ${CONSTANTS.META.CONTACT_EMAIL} directly or book a call below.`);
    }
  }

  if (isComplete && evaluation) {
    return (
      <div className='flex flex-col gap-6'>
        <section className='border-2 border-secondary rounded-md p-6 sm:p-8 flex flex-col gap-4 bg-white'>
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-200 pb-4'>
            <div className='flex flex-col gap-1'>
              <span className='text-xs font-bold uppercase tracking-widest text-neutral-500'>Your AI Readiness</span>
              <h2 className='text-2xl sm:text-3xl font-bold'>{evaluation.stageLabel}</h2>
            </div>
            <div className='flex items-baseline gap-1 px-4 py-2 rounded-md bg-secondary text-secondary-foreground w-fit'>
              <span className='text-3xl sm:text-4xl font-bold'>{evaluation.score}</span>
              <span className='text-sm text-neutral-300'>/ 100</span>
            </div>
          </div>

          <p className='text-sm sm:text-base text-neutral-800 leading-relaxed'>{evaluation.stageSummary}</p>
          <p className='text-sm text-neutral-700 bg-neutral-50 border border-neutral-200 rounded-md p-4'>
            {evaluation.opportunityNote}
          </p>
        </section>

        <section className='flex flex-col gap-4'>
          <h3 className='text-xl sm:text-2xl font-bold'>Recommended next moves for your stack</h3>
          <div className='flex flex-col gap-3'>
            {evaluation.recommendations.map((rec) => (
              <div className='border border-neutral-200 rounded-md p-5 flex flex-col gap-2 bg-white' key={rec.title}>
                <h4 className='text-base sm:text-lg font-bold'>{rec.title}</h4>
                <p className='text-sm sm:text-base text-neutral-700'>{rec.body}</p>
                {rec.guideHref && rec.guideLabel ? (
                  <Link className='text-sm font-bold w-fit' href={rec.guideHref}>
                    {rec.guideLabel}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className='border-2 border-neutral-900 rounded-md p-6 sm:p-8 flex flex-col gap-5 bg-neutral-50'>
          <div className='flex flex-col gap-1'>
            <h3 className='text-xl sm:text-2xl font-bold'>Want a free AI audit built around these answers?</h3>
            <p className='text-sm sm:text-base text-neutral-700'>
              Send your scorecard to Chris at UtahDevCo and we will follow up with a concrete audit plan, or grab a
              20-minute slot on the calendar right now.
            </p>
          </div>

          {submitStatus === 'sent' ? (
            <div className='rounded-md border border-green-200 bg-green-50 p-5 text-green-950 flex flex-col gap-3'>
              <p className='font-bold'>Scorecard sent.</p>
              <p className='text-sm'>
                We have your answers and will reply shortly. If you want to lock in a time right away, pick a slot
                below.
              </p>
              <Button asChild className='w-fit no-underline' variant='cta'>
                <a href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
                  Book a 20-min audit call
                </a>
              </Button>
            </div>
          ) : (
            <form className='flex flex-col gap-4' onSubmit={handleLeadSubmit}>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-medium text-neutral-800' htmlFor='quiz-name'>
                    Name
                  </label>
                  <input
                    autoComplete='name'
                    className='rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-hidden'
                    id='quiz-name'
                    maxLength={120}
                    onChange={(e) => setName(e.target.value)}
                    placeholder='Your name'
                    required
                    type='text'
                    value={name}
                  />
                </div>

                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-medium text-neutral-800' htmlFor='quiz-email'>
                    Work email
                  </label>
                  <input
                    autoComplete='email'
                    className='rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-hidden'
                    id='quiz-email'
                    maxLength={254}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='you@company.com'
                    required
                    type='email'
                    value={email}
                  />
                </div>
              </div>

              <div className='flex flex-col gap-1.5'>
                <label className='text-sm font-medium text-neutral-800' htmlFor='quiz-company'>
                  Company <span className='font-normal text-neutral-400'>(optional)</span>
                </label>
                <input
                  autoComplete='organization'
                  className='rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-hidden'
                  id='quiz-company'
                  maxLength={120}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder='Company name'
                  type='text'
                  value={company}
                />
              </div>

              <input
                aria-hidden='true'
                autoComplete='off'
                className='hidden'
                name='website'
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                type='text'
                value={website}
              />

              {submitStatus === 'error' ? (
                <p className='rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800' role='alert'>
                  {errorMessage}
                </p>
              ) : null}

              <div className='flex flex-col sm:flex-row gap-3 pt-1'>
                <Button className='gap-2 cursor-pointer' disabled={submitStatus === 'submitting'} type='submit'>
                  <Send className='h-4 w-4' />
                  {submitStatus === 'submitting' ? 'Sending...' : 'Send scorecard & request free AI audit'}
                </Button>
                <Button asChild className='no-underline' variant='cta'>
                  <a href={CONSTANTS.META.BOOKING_URL} rel='noopener noreferrer' target='_blank'>
                    Or schedule a 20-min call directly
                  </a>
                </Button>
              </div>
            </form>
          )}
        </section>

        <div className='flex items-center justify-between pt-2'>
          <Button className='gap-2 cursor-pointer' onClick={handleReset} type='button' variant='outline'>
            <RotateCcw className='h-4 w-4' />
            Retake quiz
          </Button>
          <Link className='text-sm font-bold' href='/how-it-works'>
            See how the free AI audit works
          </Link>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(((step + 1) / TOTAL_STEPS) * 100);

  return (
    <div className='border-2 border-secondary rounded-md p-6 sm:p-8 flex flex-col gap-6 bg-white'>
      <div className='flex flex-col gap-2'>
        <div className='flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-500'>
          <span>
            Question {step + 1} of {TOTAL_STEPS}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className='h-2 w-full rounded-full bg-neutral-200 overflow-hidden'>
          <div className='h-full bg-secondary transition-all duration-200' style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {step === 0 ? (
        <div className='flex flex-col gap-4'>
          <h2 className='text-xl sm:text-2xl font-bold'>How big is your team?</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {TEAM_SIZE_OPTIONS.map((option) => (
              <button
                className='text-left p-4 rounded-md border-2 border-neutral-200 hover:border-secondary hover:bg-neutral-50 transition-colors cursor-pointer font-medium'
                key={option.value}
                onClick={() => selectSingle('teamSize', option.value)}
                type='button'
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-1'>
            <h2 className='text-xl sm:text-2xl font-bold'>Which software tools does your team rely on every day?</h2>
            <p className='text-sm text-neutral-600'>Select all that apply.</p>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {TOOL_OPTIONS.map((tool) => {
              const selected = answers.tools.includes(tool);
              return (
                <button
                  className={`flex items-center justify-between gap-3 text-left p-4 rounded-md border-2 transition-colors cursor-pointer text-sm sm:text-base font-medium ${
                    selected
                      ? 'border-secondary bg-neutral-100 text-neutral-950'
                      : 'border-neutral-200 hover:border-neutral-400 bg-white'
                  }`}
                  key={tool}
                  onClick={() => toggleTool(tool)}
                  type='button'
                >
                  <span>{tool}</span>
                  {selected ? <Check className='h-4 w-4 shrink-0 text-secondary' /> : null}
                </button>
              );
            })}
          </div>
          <div className='flex justify-end pt-2'>
            <Button className='gap-2 cursor-pointer' onClick={() => setStep(2)} type='button'>
              Continue
              <ArrowRight className='h-4 w-4' />
            </Button>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-1'>
            <h2 className='text-xl sm:text-2xl font-bold'>
              How many hours a week does your team spend on manual data glue?
            </h2>
            <p className='text-sm text-neutral-600'>
              Copy-pasting between systems, re-keying PDFs, or reconciling spreadsheets by hand.
            </p>
          </div>
          <div className='flex flex-col gap-3'>
            {MANUAL_HOURS_OPTIONS.map((option) => (
              <button
                className='text-left p-4 rounded-md border-2 border-neutral-200 hover:border-secondary hover:bg-neutral-50 transition-colors cursor-pointer flex flex-col gap-0.5'
                key={option.value}
                onClick={() => selectSingle('manualHours', option.value)}
                type='button'
              >
                <span className='font-medium'>{option.label}</span>
                {option.helper ? <span className='text-xs sm:text-sm text-neutral-600'>{option.helper}</span> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className='flex flex-col gap-4'>
          <h2 className='text-xl sm:text-2xl font-bold'>How is your team using AI today?</h2>
          <div className='flex flex-col gap-3'>
            {AI_USAGE_OPTIONS.map((option) => (
              <button
                className='text-left p-4 rounded-md border-2 border-neutral-200 hover:border-secondary hover:bg-neutral-50 transition-colors cursor-pointer flex flex-col gap-0.5'
                key={option.value}
                onClick={() => selectSingle('aiUsage', option.value)}
                type='button'
              >
                <span className='font-medium'>{option.label}</span>
                {option.helper ? <span className='text-xs sm:text-sm text-neutral-600'>{option.helper}</span> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className='flex flex-col gap-4'>
          <h2 className='text-xl sm:text-2xl font-bold'>
            What is the biggest bottleneck slowing your office down right now?
          </h2>
          <div className='flex flex-col gap-3'>
            {BOTTLENECK_OPTIONS.map((option) => (
              <button
                className='text-left p-4 rounded-md border-2 border-neutral-200 hover:border-secondary hover:bg-neutral-50 transition-colors cursor-pointer font-medium'
                key={option.value}
                onClick={() => selectSingle('bottleneck', option.value)}
                type='button'
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 5 ? (
        <div className='flex flex-col gap-4'>
          <h2 className='text-xl sm:text-2xl font-bold'>Who would champion fixing this workflow?</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {CHAMPION_OPTIONS.map((option) => (
              <button
                className='text-left p-4 rounded-md border-2 border-neutral-200 hover:border-secondary hover:bg-neutral-50 transition-colors cursor-pointer font-medium'
                key={option.value}
                onClick={() => selectSingle('champion', option.value)}
                type='button'
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step > 0 ? (
        <div className='flex items-center justify-between pt-2 border-t border-neutral-200'>
          <Button
            className='gap-1.5 cursor-pointer'
            onClick={() => setStep((prev) => Math.max(0, prev - 1))}
            size='sm'
            type='button'
            variant='ghost'
          >
            <ArrowLeft className='h-4 w-4' />
            Back
          </Button>
          <span className='text-xs text-neutral-500'>Instant results. No email required to see your score.</span>
        </div>
      ) : (
        <p className='text-xs text-neutral-500 pt-2 border-t border-neutral-200'>
          Instant results. No email required to see your score.
        </p>
      )}
    </div>
  );
}
