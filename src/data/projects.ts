import type { Project } from './types';

const dir = (folder: string) => (file: string) => `/images/projects/${folder}/${file}`;
const portfolio = dir('portfolio');
const tennis = dir('tennis-court');
const autohub = dir('autohub');
const kolplace = dir('kolplace');
const solar = dir('solar-system');
const sipspot = dir('sipspot');
const docdrop = dir('docdrop');

// Newest first. The first image is the card thumbnail.
// Summary, description and role are translated: see `content.projects.<slug>` in src/i18n/locales/*.json.
// Put original screenshots in /images-src/projects/<project>/ and run `npm run images`;
// reference them here by name without extension (see src/utils/images.ts).
export const projects: Project[] = [
  {
    slug: 'docdrop',
    title: 'DocDrop',
    images: [
      docdrop('01-start'),
      docdrop('02-document-chat'),
      docdrop('03-video-chat'),
      docdrop('04-bulgarian'),
      docdrop('05-menu'),
      docdrop('06-history'),
    ],
    stack: ['react', 'typescript', 'tailwind', 'vite', 'node', 'express', 'postgresql', 'vercel'],
    liveUrl: 'https://docdrop-ashy.vercel.app/',
    repoUrl: 'https://github.com/nikolamihailov/DocDrop',
    year: 2026,
    status: 'inProgress',
  },
  {
    slug: 'koleto-portfolio',
    title: 'Koleto Portfolio',
    images: [
      portfolio('01-hero'),
      portfolio('02-about'),
      portfolio('03-projects'),
      portfolio('04-skills'),
      portfolio('05-experience'),
      portfolio('06-project-page'),
      portfolio('07-light'),
      portfolio('08-light-skills'),
      portfolio('09-bulgarian'),
    ],
    stack: ['react', 'typescript', 'threejs', 'sass', 'framer', 'vite', 'netlify'],
    // No liveUrl: this is the site itself, a "Live demo" link would just loop back here
    repoUrl: 'https://github.com/nikolamihailov/koleto-portfolio-site',
    year: 2026,
  },
  {
    slug: 'tennis-court-asenovgrad',
    title: 'Tennis Club Asenovgrad',
    images: [
      tennis('01-home'),
      tennis('02-booking'),
      tennis('03-confirmation'),
      tennis('05-profile'),
      tennis('06-admin-dashboard'),
      tennis('08-admin-courts'),
      tennis('10-trainer-dashboard'),
      tennis('11-trainer-schedule'),
    ],
    stack: ['nextjs', 'typescript', 'tailwind', 'prisma', 'postgresql', 'zod', 'vercel'],
    liveUrl: 'https://tennis-court-asenovgrad.vercel.app',
    repoUrl: 'https://github.com/nikolamihailov/tennis-court-asenovgrad',
    year: 2026,
  },
  {
    slug: 'sipspot',
    title: 'SipSpot',
    images: [
      sipspot('01-home'),
      sipspot('02-recipes'),
      sipspot('03-recipe-detail'),
      sipspot('04-signature'),
      sipspot('05-gallery'),
      sipspot('06-gallery-lightbox'),
      sipspot('07-testimonials'),
      sipspot('08-reservation'),
      sipspot('09-about'),
    ],
    stack: ['react', 'typescript', 'reactquery', 'axios', 'reactrouter', 'framer', 'sass', 'vite', 'netlify'],
    liveUrl: 'https://sipspot.netlify.app/',
    repoUrl: 'https://github.com/nikolamihailov/React-Projects/tree/main/sipspot',
    year: 2025,
  },
  {
    slug: 'autohub',
    title: 'AutoHub',
    images: [
      autohub('01-home-full'),
      autohub('02-offers'),
      autohub('03-details'),
      autohub('04-latest-offers'),
      autohub('05-about'),
      autohub('06-contacts'),
      autohub('07-login'),
    ],
    stack: ['angular', 'typescript', 'node', 'express', 'mongodb', 'mongoose', 'jwt', 'vercel'],
    liveUrl: 'https://autohub-k.vercel.app/home',
    repoUrl: 'https://github.com/nikolamihailov/AutoHub',
    year: 2025,
  },
  {
    slug: 'kolplace',
    title: 'KolPlace',
    images: [
      kolplace('02-home-tvs'),
      kolplace('01-home-tvs-dark'),
      kolplace('03-product-dark'),
      kolplace('04-product-reviews-dark'),
      kolplace('05-cart-dark'),
      kolplace('06-category-games-dark'),
      kolplace('07-deals-dark'),
      kolplace('08-our-stores-dark'),
      kolplace('09-about-us-dark'),
      kolplace('10-sign-in'),
    ],
    stack: ['react', 'reactrouter', 'framer', 'node', 'express', 'mongodb', 'mongoose', 'jwt'],
    liveUrl: 'https://kolplace-one.vercel.app/',
    repoUrl:
      'https://github.com/nikolamihailov/React-Projects/tree/main/kolplace%20-%20Final%20React%20Project%20SoftUni',
    year: 2024,
  },
  {
    slug: 'solar-system-planets',
    title: 'Solar System Planets',
    images: [solar('01-home'), solar('02-saturn'), solar('03-mars')],
    stack: ['react', 'typescript', 'threejs', 'vite'],
    liveUrl: 'https://planets-sl.netlify.app/',
    repoUrl: 'https://github.com/nikolamihailov/React-Projects/tree/main/solar-system-planets',
    year: 2024,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
