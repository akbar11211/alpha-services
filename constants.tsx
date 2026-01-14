
import { ServiceItem, PricingPlan, Industry } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'bookkeeping',
    title: 'Precision Bookkeeping',
    description: 'Clean, accurate, and tax-ready financials delivered every month.',
    icon: 'account_balance_wallet',
  },
  {
    id: 'tax',
    title: 'Tax Planning',
    description: 'Proactive strategies to minimize liability and ensure compliance year-round.',
    icon: 'query_stats',
  },
  {
    id: 'payroll',
    title: 'Automated Payroll',
    description: 'Worry-free payroll processing and automatic tax filings.',
    icon: 'payments',
  },
  {
    id: 'advisory',
    title: 'CFO Advisory',
    description: 'Strategic financial guidance to help scale your business with confidence.',
    icon: 'insights',
  },
];

export const INDUSTRIES: Industry[] = [
  {
    name: 'Small Business',
    description: 'Tailored solutions for retailers, agencies, and local services.',
    image: 'https://picsum.photos/seed/biz1/800/600',
    icon: 'storefront',
  },
  {
    name: 'Gig Workers',
    description: 'Streamlined expense tracking for freelancers and consultants.',
    image: 'https://picsum.photos/seed/gig1/800/600',
    icon: 'hail',
  },
  {
    name: 'Real Estate',
    description: 'Specialized reporting for property owners and managers.',
    image: 'https://picsum.photos/seed/prop1/800/600',
    icon: 'apartment',
  },
  {
    name: 'SaaS & Tech',
    description: 'Revenue recognition and burn rate tracking for modern startups.',
    image: 'https://picsum.photos/seed/tech1/800/600',
    icon: 'terminal',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Essential',
    price: '$299',
    features: ['Monthly Bookkeeping', 'Standard Financial Reports', 'Tax Prep Support', 'Single Bank Account'],
  },
  {
    name: 'Growth',
    price: '$599',
    features: ['Real-time Reporting', 'Unlimited Bank Connections', 'Payroll Support', 'Quarterly Strategy Call'],
    isPopular: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    features: ['Dedicated CFO Advisor', 'Cash Flow Forecasting', 'Bill Pay & Invoicing', 'Custom Integrations'],
  },
];
