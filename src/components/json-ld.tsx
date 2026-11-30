type JsonLdProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
};

export function JsonLd({ data }: JsonLdProps) {
  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} type='application/ld+json' />;
}

export type FaqItem = {
  question: string;
  answer: string;
};

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness', 'Organization'],
  '@id': 'https://www.utahdevco.com/#organization',
  name: 'UtahDevCo',
  alternateName: 'Utah Dev Co',
  url: 'https://www.utahdevco.com',
  logo: 'https://www.utahdevco.com/images/logos/udc-background-square.png',
  image: 'https://www.utahdevco.com/images/logos/udc-background-square.png',
  email: 'hey@utahdevco.com',
  description:
    'Utah custom software and practical AI integration studio. Start with a free AI audit to map where LLMs and automation plug directly into your existing business software.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Draper',
    addressRegion: 'UT',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Salt Lake City' },
    { '@type': 'City', name: 'Draper' },
    { '@type': 'City', name: 'Lehi' },
    { '@type': 'City', name: 'Provo' },
    { '@type': 'City', name: 'Ogden' },
    { '@type': 'State', name: 'Utah' },
  ],
  founder: {
    '@type': 'Person',
    '@id': 'https://www.chrisesplin.com/#person',
    name: 'Chris Esplin',
    url: 'https://www.chrisesplin.com',
    jobTitle: 'Founder & Principal Software Architect',
  },
  sameAs: [
    'https://www.chrisesplin.com',
    'https://github.com/UtahDevCo',
    'https://www.youtube.com/ChrisEsplin',
    'https://clutch.co/profile/utahdevco',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'UtahDevCo Services',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Free AI Audit',
        price: '0',
        priceCurrency: 'USD',
        description:
          'Free AI and workflow audit for Utah businesses identifying practical LLM integrations with existing software tools, followed by a tailored roadmap.',
        url: 'https://www.utahdevco.com/how-it-works',
      },
      {
        '@type': 'Offer',
        name: 'Integrated Workforce AI & Custom Automation',
        description:
          'Custom internal tools, LLM workflows, and bank, ERP, QuickBooks, CRM, and ServiceTitan integrations built by senior engineers.',
        url: 'https://www.utahdevco.com/how-it-works',
      },
      {
        '@type': 'Offer',
        name: 'Home Services Back-Office Automation',
        description:
          'ServiceTitan, Jobber, and QuickBooks reconciliation, job costing, and dispatch workflow automation for Utah HVAC, plumbing, electrical, and roofing companies.',
        url: 'https://www.utahdevco.com/industries/home-services',
      },
      {
        '@type': 'Offer',
        name: 'Wholesale & Distribution Workflow Automation',
        description:
          'Automated PDF purchase order, invoice, and BOL parsing plus ERP-to-QuickBooks sync for Utah distributors and wholesalers.',
        url: 'https://www.utahdevco.com/industries/wholesale-distribution',
      },
    ],
  },
};
