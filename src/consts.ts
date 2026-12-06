export const SITE = {
  name: 'The Puppergram',
  title: 'The Puppergram',
  description:
    'A photo album of the family dogs: AeAe, Callie, Bambi, and her litter of seven puppies.',
  url: 'https://gelogabz.github.io',
  locale: 'en',
  author: 'Gelo Baring',
  email: 'gelobaring19@gmail.com',
  ogImage: '/og-default.jpg',
} as const;

export const NAV = [
  { href: '/', label: 'Gallery' },
  { href: '/about/', label: 'About' },
] as const;
