import { SiAngular, SiGraphql, SiReact, SiShopify, SiTypescript } from 'react-icons/si'
import { TbBrandOpenai, TbBrandGithubCopilot, } from 'react-icons/tb'

export const profile = {
  name: 'Kate Akins',
  title: 'Senior Software Engineer',
  employer: 'General Motors',
  intro: 'I build scalable, intuitive web experiences at the intersection of engineering, design, and business.',
  contactUrl: 'https://www.linkedin.com/in/kateakins',
  resumeUrl: '', // Optional. For a file in public/, use './Kate-Akins.pdf'.
}

export const projects = [
  {
    title: 'Mobile Experience',
    image: 'mobile.webp',
    highlights: [
      'Integrated mobile single sign-on (SSO) across GM applications.',
      'Developed responsive layouts for mobile and desktop users.',
      'Enabled seamless transitions between native apps and web experiences.',
    ]
  },
  {
    title: 'API Integration',
    image: 'checkout.webp',
    highlights: [
      'Defined API contracts across Shopify, Zuora, and GM services.',
      'Mapped complex subscription pricing and promotional discounts.',
      'Validated API requests and responses using Insomnia.',
    ]
  },
  {
    title: 'Global Expansion',
    image: 'markets.webp',
    highlights: [
      'Refactored U.S.-specific frontend architecture to support multiple international markets.',
      'Enabled Canadian and Mexican storefronts through reusable, market-agnostic components.',
      'Led technical discovery for Middle Eastern checkout, mapping Zuora APIs and defining integration requirements.',
    ],
  },
  {
    title: 'Performance & Efficiency',
    image: 'speed.webp',
    highlights: [
      'Optimized frontend performance, cutting page load times from 9 seconds to 4 seconds.',
      'Simplified storefront maintenance through reusable, configurable components.',
      'Accelerated content updates from two weeks to five minutes.',
    ],
  },
]

export const technologies = [
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Angular', icon: SiAngular },
  { name: 'GraphQL', icon: SiGraphql },
  { name: 'Shopify', icon: SiShopify },
  { name: 'Zuora', icon: null },
  { name: 'ChatGPT', icon: TbBrandOpenai },
  { name: 'GitHub Copilot', icon: TbBrandGithubCopilot },
]

export const expertise = [
  {
    title: 'Frontend Development',
    detail:
      'Responsive design, reusable components, and scalable application architecture',
  },
  {
    title: 'API Integration & eCommerce',
    detail:
      'REST, GraphQL, subscription management, and payment workflows',
  },
  {
    title: 'Technical Leadership',
    detail:
      'Solution design, technical documentation, cross-functional collaboration, and mentoring',
  },
  {
    title: 'AI-Assisted Development',
    detail:
      'AI-assisted coding, prompt engineering, debugging, technical research, and documentation',
  },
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
