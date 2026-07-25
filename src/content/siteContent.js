export const company = {
  name: 'Northstar AI',
  tagline: 'Revenue intelligence for fast-moving B2B teams.',
  description:
    'Northstar AI helps B2B revenue teams connect signal data, automate follow-up, and forecast with confidence.',
  url: 'https://northstarai.example.com',
  email: 'hello@northstarai.example.com',
  phone: '+1 (415) 555-0149',
};

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Product', to: '/product' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export const homePageContent = {
  slug: '/',
  title: 'Northstar AI',
  description:
    'Northstar AI helps B2B revenue teams turn scattered activity into reliable forecasting and faster execution.',
  hero: {
    eyebrow: 'Revenue intelligence for modern B2B teams',
    title: 'Turn pipeline noise into confident decisions.',
    description:
      'Unify customer activity, prioritize the accounts most likely to convert, and give your go-to-market leaders a live view of momentum.',
    primaryCta: { label: 'Book a live demo', href: '/contact' },
    secondaryCta: { label: 'Explore the platform', href: '/product' },
  },
  stats: [
    { value: '4.2x', label: 'faster forecast reviews' },
    { value: '18 hrs', label: 'saved every week per rep' },
    { value: '94%', label: 'team adoption within 30 days' },
  ],
  features: [
    {
      title: 'Signal orchestration',
      description: 'Blend CRM, product usage, and support signals into a single revenue view.',
    },
    {
      title: 'Automated next steps',
      description: 'Trigger playbooks based on intent shifts, renewal risk, and expansion opportunities.',
    },
    {
      title: 'Forecast confidence',
      description: 'Surface the accounts with momentum and explain forecast changes to executives instantly.',
    },
  ],
  testimonial: {
    quote:
      'Northstar gives our revenue team one shared source of truth and makes every update feel actionable.',
    author: 'Mina Patel',
    role: 'VP Revenue Operations, Hillon Labs',
  },
  faq: [
    {
      question: 'How quickly can a team get started?',
      answer:
        'Most teams complete onboarding in under two weeks, with guided templates for CRM setup and playbook rollout.',
    },
    {
      question: 'Does Northstar work with our current stack?',
      answer:
        'Yes. Northstar connects with Salesforce, HubSpot, Gong, Slack, and dozens of product analytics tools.',
    },
    {
      question: 'Can we customize the scoring model?',
      answer:
        'Absolutely. Revenue leaders can tailor scoring rules by segment, lifecycle stage, and target outcome.',
    },
  ],
  cta: {
    title: 'See how Northstar turns operational clarity into growth.',
    description: 'Bring your GTM team together with a single platform for execution and forecasting.',
    label: 'Start your evaluation',
    href: '/contact',
  },
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Northstar AI',
      url: 'https://northstarai.example.com',
      logo: 'https://northstarai.example.com/logo.png',
      description: 'Revenue intelligence for B2B teams.',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'hello@northstarai.example.com',
        telephone: '+1-415-555-0149',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Northstar AI Revenue OS',
      description:
        'A revenue intelligence platform that unifies go-to-market signals and automates follow-up actions.',
      brand: { '@type': 'Brand', name: 'Northstar AI' },
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: '0', availability: 'https://schema.org/InStock' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How quickly can a team get started?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most teams complete onboarding in under two weeks, with guided templates for CRM setup and playbook rollout.',
          },
        },
      ],
    },
  ],
};

export const productPageContent = {
  slug: '/product',
  title: 'Product',
  description:
    'See how Northstar AI helps revenue teams convert scattered customer signals into decisive action.',
  hero: {
    eyebrow: 'Platform overview',
    title: 'A single operating system for revenue execution.',
    description:
      'Give your team the visibility to spot momentum early, act faster, and keep every account moving toward the next milestone.',
    primaryCta: { label: 'View pricing', href: '/pricing' },
    secondaryCta: { label: 'Talk to sales', href: '/contact' },
  },
  modules: [
    {
      title: 'Live signal map',
      description: 'Monitor buying signals from meetings, product usage, and customer health in one place.',
    },
    {
      title: 'Guided playbooks',
      description: 'Automate handoffs for renewals, expansion, and recovery with clear next actions.',
    },
    {
      title: 'Executive forecast view',
      description: 'Explain forecast changes with context so leaders can make confident calls.',
    },
  ],
  outcomes: [
    'Reduce time spent finding account context by 63%',
    'Accelerate handoffs between sales, success, and marketing',
    'Improve forecast confidence with explainable signals',
  ],
  faq: [
    {
      question: 'What types of teams benefit most?',
      answer:
        'Northstar is especially effective for mid-market and enterprise revenue teams balancing sales, customer success, and operations.',
    },
    {
      question: 'Is the product secure?',
      answer:
        'Yes. Northstar supports SSO, audit logs, granular permissions, and regional data controls for enterprise security needs.',
    },
  ],
  cta: {
    title: 'See the product in action.',
    description: 'Review the workflows your team will use every day and map them to your current process.',
    label: 'Book a guided tour',
    href: '/contact',
  },
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Northstar AI Revenue OS',
      description:
        'A revenue intelligence platform that helps B2B teams act on signals and improve forecast accuracy.',
      brand: { '@type': 'Brand', name: 'Northstar AI' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What types of teams benefit most?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Northstar is especially effective for mid-market and enterprise revenue teams balancing sales, customer success, and operations.',
          },
        },
      ],
    },
  ],
};

export const pricingPageContent = {
  slug: '/pricing',
  title: 'Pricing',
  description:
    'Choose a Northstar AI plan that fits your GTM motion and drives faster adoption across the team.',
  hero: {
    eyebrow: 'Flexible pricing',
    title: 'Scale from a lean revenue team to a full operating system.',
    description:
      'Every plan includes signal ingestion, playbooks, and forecasting tools so your team can move from setup to value quickly.',
    primaryCta: { label: 'Request a quote', href: '/contact' },
    secondaryCta: { label: 'See product details', href: '/product' },
  },
  plans: [
    {
      name: 'Launch',
      price: '$49',
      description: 'Great for teams validating a single GTM motion.',
      features: ['3 connected data sources', 'Unlimited playbooks', 'Weekly forecast snapshots'],
    },
    {
      name: 'Growth',
      price: '$129',
      description: 'For scaling teams that need cross-functional coordination.',
      features: ['Unlimited users', 'Advanced automation', 'Executive reporting dashboards'],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Tailored security, policy controls, and strategic onboarding.',
      features: ['SSO and audit logs', 'Custom data residency controls', 'Dedicated success architect'],
    },
  ],
  faq: [
    {
      question: 'Can we upgrade later?',
      answer:
        'Yes. Most teams start on Launch or Growth and expand into Enterprise when they need deeper controls.',
    },
    {
      question: 'Is there a free trial?',
      answer:
        'We offer guided pilots with data-backed onboarding so your team can evaluate the workflow before committing.',
    },
  ],
  cta: {
    title: 'Need a tailored plan for your team?',
    description: 'Share your goals and we will recommend the right configuration for your org.',
    label: 'Get in touch',
    href: '/contact',
  },
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Northstar AI pricing plans',
      description: 'Pricing tiers for the Northstar AI Revenue OS platform.',
      brand: { '@type': 'Brand', name: 'Northstar AI' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can we upgrade later?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Most teams start on Launch or Growth and expand into Enterprise when they need deeper controls.',
          },
        },
      ],
    },
  ],
};

export const contactPageContent = {
  slug: '/contact',
  title: 'Contact',
  description:
    'Get in touch with Northstar AI to see the product live or discuss your go-to-market workflow.',
  hero: {
    eyebrow: 'Contact Northstar',
    title: 'Let’s build a stronger revenue engine together.',
    description:
      'Share a bit about your team and we will follow up with a tailored overview of the platform and rollout plan.',
    primaryCta: { label: 'Email sales', href: 'mailto:hello@northstarai.example.com' },
    secondaryCta: { label: 'Call us', href: 'tel:+14155550149' },
  },
  contactMethods: [
    { title: 'Sales', value: 'hello@northstarai.example.com' },
    { title: 'Phone', value: '+1 (415) 555-0149' },
    { title: 'Office', value: '451 Market Street, San Francisco, CA' },
  ],
  faq: [
    {
      question: 'What happens after I submit the form?',
      answer:
        'You will receive a follow-up from our team within one business day with next steps and a suggested demo agenda.',
    },
  ],
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Northstar AI',
      url: 'https://northstarai.example.com',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'hello@northstarai.example.com',
        telephone: '+1-415-555-0149',
      },
    },
  ],
};
