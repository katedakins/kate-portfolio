import { SiAngular, SiGraphql, SiReact, SiShopify, SiTypescript } from 'react-icons/si'

export const profile = {
  name: 'Kate Akins',
  title: 'Senior Software Engineer',
  employer: 'General Motors',
  intro: 'I make it easier for drivers to choose, buy, and manage their OnStar plans.',
  contactUrl: 'https://www.linkedin.com/in/kateakins',
  resumeUrl: '', // Optional. For a file in public/, use './Kate-Akins.pdf'.
}

export const projects = [
  {
    title: 'Mobile integration',
    image: 'mobile.webp',
    description: 'Drivers can open the mobile storefront from a GM app without signing in again.',
  },
  {
    title: 'API integration',
    image: 'checkout.webp',
    description: 'Mapped pricing and discount data between GM and Zuora at checkout.',
  },
  {
    title: 'Market expansion',
    image: 'markets.webp',
    description: 'Adapted the U.S. storefront for Canada and Mexico.',
  },
  {
    title: 'Page performance',
    image: 'speed.webp',
    description: 'Helped cut page load time from 9 seconds to 3–4 seconds.',
  },
]

export const technologies = [
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Angular', icon: SiAngular },
  { name: 'GraphQL', icon: SiGraphql },
  { name: 'Shopify', icon: SiShopify },
  { name: 'Zuora', icon: null },
]

export const expertise = [
  { title: 'Front-end development', detail: 'Responsive layouts and reusable components' },
  { title: 'Subscription commerce', detail: 'Plan selection, checkout, and renewals' },
  { title: 'Technical leadership', detail: 'API requirements, design reviews, and mentoring' },
]

export const resume = {
  tenure: 'June 2019 – present · Promoted to Senior Software Engineer in August 2025',
  highlights: [
    'Helped reduce OnStar page load time from 9 seconds to 3–4 seconds.',
    'Adapted the U.S. storefront for Canada and Mexico and defined checkout requirements for Middle Eastern markets.',
    'Tested Zuora APIs in Insomnia and mapped pricing, discounts and billing periods for checkout and plan management.',
    'Wrote technical design documents, presented recommendations and mentored junior engineers.',
  ],
  education: ['Master of Business Administration', 'Master of Science in Information Systems'],
}
