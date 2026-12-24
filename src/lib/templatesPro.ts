import type { Project, TemplateMeta } from '../types';
import {
  animate,
  baseProject,
  ctaBand,
  el,
  featureGrid,
  footer,
  heroCentered,
  navbar,
  responsive,
  withPages,
  type Palette,
} from './templateKit';

function priceCard(p: Palette, name: string, price: string, desc: string, items: string[]): ReturnType<typeof el> {
  return animate(
    el('card', '', { background: p.surface, border: `1px solid ${p.border}`, 'border-radius': '18px', padding: '28px', display: 'flex', 'flex-direction': 'column', gap: '12px' }, {}, [
      el('text', name, { 'font-size': '15px', 'font-weight': '700', color: p.accent, 'text-transform': 'uppercase', 'letter-spacing': '0.1em' }),
      el('heading', price, { 'font-size': '40px', 'font-weight': '800', color: p.text, margin: '0' }, { level: 'h3' }),
      el('paragraph', desc, { 'font-size': '13px', color: p.muted, margin: '0' }),
      el('divider', '', { background: p.border, height: '1px', margin: '6px 0' }),
      ...items.map((item) => el('text', '✓  ' + item, { 'font-size': '13px', color: p.text })),
      el('button', 'Choose plan', { background: p.accent, color: p.accentText, padding: '12px 18px', 'border-radius': '10px', 'margin-top': '12px', 'text-align': 'center' }, { href: '#' }),
    ]),
    'fade-up',
    { trigger: 'scroll' }
  );
}

function galleryStrip(p: Palette, titles: string[]): ReturnType<typeof el> {
  const grid = el(
    'grid',
    '',
    { display: 'grid', 'grid-template-columns': 'repeat(3, minmax(0, 1fr))', gap: '16px' },
    {},
    titles.map((title) =>
      el('card', '', { padding: '0', overflow: 'hidden', 'border-radius': '16px', border: `1px solid ${p.border}`, background: p.bg }, {}, [
        el('image', '', { width: '100%', height: '210px', 'object-fit': 'cover', display: 'block' }, { alt: title }),
        el('text', title, { display: 'block', padding: '14px 16px', 'font-size': '13px', 'font-weight': '600', color: p.text }),
      ])
    )
  );
  responsive(grid, { 'grid-template-columns': 'repeat(2, minmax(0, 1fr))' }, { 'grid-template-columns': '1fr' });
  return grid;
}

function buildRestaurant(): Project {
  const p: Palette = {
    bg: '#14100d',
    surface: '#1e1814',
    border: '#382c24',
    text: '#faf3e8',
    muted: '#b8a898',
    accent: '#e07a3d',
    accentText: '#1a1009',
    heroBg: 'radial-gradient(110% 90% at 70% 0%, #4a2514 0%, #14100d 68%)',
  };
  const menuGrid = el('grid', '', { display: 'grid', 'grid-template-columns': 'repeat(2, minmax(0, 1fr))', gap: '24px' }, {}, [
    el('card', '', { background: p.surface, border: `1px solid ${p.border}`, 'border-radius': '16px', padding: '28px' }, {}, [
      el('heading', 'Small plates', { 'font-size': '22px', color: p.accent, margin: '0 0 18px' }, { level: 'h2' }),
      el('paragraph', 'Charred sourdough & cultured butter · $9\nHeirloom tomato & basil · $14\nWood-fired octopus · $22', { color: p.text, 'line-height': '2', margin: '0' }),
    ]),
    el('card', '', { background: p.surface, border: `1px solid ${p.border}`, 'border-radius': '16px', padding: '28px' }, {}, [
      el('heading', 'From the hearth', { 'font-size': '22px', color: p.accent, margin: '0 0 18px' }, { level: 'h2' }),
      el('paragraph', 'Dry-aged ribeye · $58\nWhole roasted sea bass · $42\nWild mushroom risotto · $28', { color: p.text, 'line-height': '2', margin: '0' }),
    ]),
  ]);
  responsive(menuGrid, { 'grid-template-columns': '1fr' });

  return withPages(
    baseProject('Ember Table'),
    [
      navbar(p, 'EMBER', ['Menu', 'Story', 'Visit'], 'Book a table'),
      heroCentered(p, 'Wood-fired kitchen', 'A table worth lingering at.', 'Seasonal cooking over open flame, with warm hospitality and an unforgettable cellar.', 'Reserve a table', 'View menu'),
      featureGrid(p, 'The Ember way', 'Simple ingredients, careful fire.', [
        { icon: 'star', title: 'Open hearth', desc: 'Every plate is finished over live oak embers for deep, smoky character.' },
        { icon: 'check', title: 'Local growers', desc: 'Produce harvested within 80 miles and changed with the seasons.' },
        { icon: 'zap', title: 'Natural cellar', desc: 'Small-producer wines chosen to match the food, never the trend.' },
      ]),
      ctaBand(p, 'Join us this evening', 'Dinner Tuesday through Sunday, from 5:30 PM.', 'Book a table'),
      footer(p, 'EMBER TABLE', 'Good food, slow evenings.'),
    ],
    'Ember Table — Wood-fired dining',
    [{
      name: 'Menu',
      path: '/menu',
      title: 'Ember — Seasonal Menu',
      elements: [
        responsive(navbar(p, 'EMBER', ['Menu', 'Story', 'Visit'], 'Book a table'), { padding: '16px 20px' }),
        el('section', '', { padding: '72px 32px' }, {}, [
          el('container', '', { 'max-width': '960px', margin: '0 auto' }, {}, [
            animate(el('heading', 'Seasonal Menu', { 'font-size': '52px', color: p.text, margin: '0 0 12px' }, { level: 'h1' }), 'fade-up', { trigger: 'load' }),
            el('paragraph', 'Fire-roasted plates, local produce and a cellar built for long evenings.', { color: p.muted, 'font-size': '17px', margin: '0 0 40px' }),
            menuGrid,
          ]),
        ]),
        footer(p, 'EMBER TABLE', 'Good food, slow evenings.'),
      ],
    }]
  );
}

function buildEvent(): Project {
  const p: Palette = {
    bg: '#080a12',
    surface: '#111526',
    border: '#252c47',
    text: '#f4f6ff',
    muted: '#9aa4c2',
    accent: '#38bdf8',
    accentText: '#06121d',
    heroBg: 'radial-gradient(100% 90% at 30% 0%, #123550 0%, #080a12 65%)',
  };
  return withPages(baseProject('Signal Conference'), [
    navbar(p, 'SIGNAL', ['Speakers', 'Schedule', 'Venue'], 'Get tickets'),
    heroCentered(p, 'October 14–15 · Berlin', 'Where builders meet what’s next.', 'Two days of sharp talks, hands-on workshops and conversations that outlast the conference.', 'Get tickets', 'See schedule'),
    featureGrid(p, 'Featured speakers', 'People shaping the craft.', [
      { icon: 'star', title: 'Maya Ortiz', desc: 'Design systems lead — scaling craft across 40 products.' },
      { icon: 'zap', title: 'Devon Park', desc: 'Principal engineer — realtime architectures at global scale.' },
      { icon: 'code', title: 'Lina Novak', desc: 'Founder — building tools for independent creators.' },
    ]),
    el('section', '', { padding: '80px 32px', background: p.bg }, {}, [
      el('container', '', { 'max-width': '900px', margin: '0 auto' }, {}, [
        animate(el('heading', 'Day one schedule', { 'font-size': '36px', color: p.text, 'margin-bottom': '32px' }, { level: 'h2' }), 'fade-up', { trigger: 'scroll' }),
        ...[
          ['09:00', 'Doors open & coffee'],
          ['10:00', 'Opening keynote — Designing for clarity'],
          ['13:30', 'Workshops: systems, motion, performance'],
          ['16:00', 'Panel — Independent software in 2026'],
        ].map(([time, title]) =>
          el('flex', '', { display: 'flex', gap: '24px', padding: '18px 0', borderBottom: `1px solid ${p.border}`, 'align-items': 'center' }, {}, [
            el('text', time, { 'font-size': '14px', 'font-weight': '700', color: p.accent, 'min-width': '70px' }),
            el('paragraph', title, { color: p.text, 'font-size': '16px', margin: '0' }),
          ])
        ),
      ]),
    ]),
    ctaBand(p, 'Early-bird passes are open', 'Limited to 400 attendees. Includes both days and the evening reception.', 'Get tickets'),
    footer(p, 'SIGNAL CONFERENCE', 'Two days for people who build.'),
  ], 'Signal — Where builders meet what’s next');
}

function buildAcademy(): Project {
  const p: Palette = {
    bg: '#0b0d14',
    surface: '#141824',
    border: '#282f42',
    text: '#f3f5fb',
    muted: '#9ba4ba',
    accent: '#34d399',
    accentText: '#041711',
    heroBg: 'linear-gradient(135deg, #0f2a24 0%, #0b0d14 62%)',
  };
  const grid = el('grid', '', { display: 'grid', 'grid-template-columns': 'repeat(2, minmax(0, 1fr))', gap: '20px' }, {},
    [
      ['Product Design Foundations', '8 weeks · 24 lessons', 'From research to polished, shippable interfaces.'],
      ['Frontend Systems', '10 weeks · 32 lessons', 'Accessible components, layout and motion in practice.'],
      ['Brand & Typography', '6 weeks · 18 lessons', 'Build a visual voice that holds up everywhere.'],
      ['Shipping Your First SaaS', '12 weeks · 36 lessons', 'Design, build and launch a real product.'],
    ].map(([title, meta, desc]) =>
      animate(el('card', '', { background: p.surface, border: `1px solid ${p.border}`, 'border-radius': '18px', padding: '28px' }, {}, [
        el('text', meta, { 'font-size': '11px', 'font-weight': '700', color: p.accent, 'text-transform': 'uppercase', 'letter-spacing': '0.1em' }),
        el('heading', title, { 'font-size': '22px', color: p.text, margin: '12px 0 8px' }, { level: 'h3' }),
        el('paragraph', desc, { color: p.muted, 'font-size': '14px', 'line-height': '1.7', margin: '0 0 18px' }),
        el('button', 'Explore course', { background: 'transparent', color: p.accent, border: `1px solid ${p.accent}`, padding: '10px 16px', 'border-radius': '10px' }, { href: '#' }),
      ]), 'fade-up', { trigger: 'scroll' })
    )
  );
  responsive(grid, { 'grid-template-columns': '1fr' });
  return withPages(baseProject('Northstar Academy'), [
    navbar(p, 'NORTHSTAR', ['Courses', 'Mentors', 'Pricing'], 'Enroll now'),
    heroCentered(p, 'Learn by making', 'Craft skills for a changing industry.', 'Guided courses, honest critique and a community of people who ship real work.', 'Browse courses', 'How it works'),
    featureGrid(p, 'Why Northstar', 'Built for depth, not badges.', [
      { icon: 'check', title: 'Project-based', desc: 'Every module ends in something you can put in your portfolio.' },
      { icon: 'star', title: 'Real mentors', desc: 'Feedback from working designers and engineers, not scripts.' },
      { icon: 'layout', title: 'Lifetime access', desc: 'Keep the lessons and update them as the craft evolves.' },
    ]),
    el('section', '', { padding: '80px 32px', background: p.bg }, {}, [
      el('container', '', { 'max-width': '1000px', margin: '0 auto' }, {}, [
        el('heading', 'Current courses', { 'font-size': '36px', color: p.text, 'margin-bottom': '32px', 'text-align': 'center' }, { level: 'h2' }),
        grid,
      ]),
    ]),
    ctaBand(p, 'Start with a free lesson', 'No commitment. See how we teach before you enroll.', 'Try a lesson'),
    footer(p, 'NORTHSTAR ACADEMY', 'Learn by making things that matter.'),
  ], 'Northstar Academy — Craft skills for a changing industry');
}

function buildNonprofit(): Project {
  const p: Palette = {
    bg: '#0f1014',
    surface: '#191b22',
    border: '#2d303b',
    text: '#f7f7fa',
    muted: '#a2a5b2',
    accent: '#f472b6',
    accentText: '#240b18',
    heroBg: 'radial-gradient(100% 90% at 50% 0%, #3d1834 0%, #0f1014 68%)',
  };
  return withPages(baseProject('Open Hands'), [
    navbar(p, 'OPEN HANDS', ['Mission', 'Impact', 'Stories'], 'Donate'),
    heroCentered(p, 'Community-led change', 'Every neighborhood deserves a fair start.', 'We fund local organizers, after-school programs and clean-water projects where they make the biggest difference.', 'Donate today', 'See our impact'),
    featureGrid(p, 'Where your support goes', 'Transparent, local and measurable.', [
      { icon: 'star', title: '82% direct funding', desc: 'Most of every donation goes straight to community-led programs.' },
      { icon: 'check', title: 'Local partners', desc: 'Decisions are made by the people who live in each neighborhood.' },
      { icon: 'rocket', title: 'Public reporting', desc: 'Quarterly impact reports and open financials for every grant.' },
    ]),
    ctaBand(p, 'Be part of the next chapter', 'A monthly gift of $15 funds a student’s after-school program for a term.', 'Give monthly'),
    footer(p, 'OPEN HANDS', 'Community-led change, together.'),
  ], 'Open Hands — Every neighborhood deserves a fair start');
}

function buildRealEstate(): Project {
  const p: Palette = {
    bg: '#0d1218',
    surface: '#151e28',
    border: '#2a3846',
    text: '#f2f6fa',
    muted: '#9cacbc',
    accent: '#e2b06a',
    accentText: '#1c1409',
    heroBg: 'linear-gradient(135deg, #24313d 0%, #0d1218 62%)',
  };
  return withPages(baseProject('Haven Estates'), [
    navbar(p, 'HAVEN', ['Listings', 'Neighborhoods', 'About'], 'Book a viewing'),
    heroCentered(p, 'Curated homes', 'Find a place that feels like yours.', 'Architectural homes, honest guidance and a calm way to navigate the market.', 'Browse listings', 'Talk to an agent'),
    el('section', '', { padding: '80px 32px', background: p.bg }, {}, [
      el('container', '', { 'max-width': '1120px', margin: '0 auto' }, {}, [
        animate(el('heading', 'Featured homes', { 'font-size': '36px', color: p.text, 'margin-bottom': '32px' }, { level: 'h2' }), 'fade-up', { trigger: 'scroll' }),
        galleryStrip(p, ['The Ridge House · 4 bed · $1.2M', 'Harbor Loft · 2 bed · $740K', 'Cedar Court · 3 bed · $960K']),
      ]),
    ]),
    featureGrid(p, 'The Haven difference', 'Thoughtful advice at every step.', [
      { icon: 'check', title: 'Vetted listings', desc: 'We visit every home before it reaches you — no surprises.' },
      { icon: 'layout', title: 'Clear numbers', desc: 'Straightforward pricing, timelines and local market context.' },
      { icon: 'star', title: 'One dedicated agent', desc: 'A single point of contact from first viewing to moving day.' },
    ]),
    footer(p, 'HAVEN ESTATES', 'Homes chosen with care.'),
  ], 'Haven Estates — Find a place that feels like yours');
}

function buildFitness(): Project {
  const p: Palette = {
    bg: '#0b0c10',
    surface: '#15161e',
    border: '#2a2c39',
    text: '#f7f7fa',
    muted: '#a1a3b4',
    accent: '#a3e635',
    accentText: '#121a05',
    heroBg: 'radial-gradient(110% 90% at 60% 0%, #273813 0%, #0b0c10 65%)',
  };
  return withPages(baseProject('Form Studio'), [
    navbar(p, 'FORM', ['Classes', 'Coaches', 'Membership'], 'Join the studio'),
    heroCentered(p, 'Strength & movement', 'Train with intention.', 'Small-group classes, expert coaching and a space built for progress — not performance.', 'Start a free week', 'View schedule'),
    featureGrid(p, 'Find your rhythm', 'Programming that meets you where you are.', [
      { icon: 'zap', title: 'Strength lab', desc: 'Progressive lifting in groups capped at eight people.' },
      { icon: 'layout', title: 'Mobility flow', desc: 'Restore range of motion and move without restriction.' },
      { icon: 'rocket', title: 'Conditioning', desc: 'Interval sessions engineered for sustainable energy.' },
    ]),
    el('section', '', { padding: '72px 32px', background: p.surface }, {}, [
      el('container', '', { 'max-width': '1000px', margin: '0 auto' }, {}, [
        animate(el('heading', 'Memberships', { 'font-size': '36px', color: p.text, 'text-align': 'center', 'margin-bottom': '36px' }, { level: 'h2' }), 'fade-up', { trigger: 'scroll' }),
        el('grid', '', { display: 'grid', 'grid-template-columns': 'repeat(2, minmax(0, 1fr))', gap: '20px' }, {}, [
          priceCard(p, 'Unlimited', '$129 / mo', 'Every class, every day.', ['Unlimited group classes', 'Monthly movement assessment', 'Bring a friend twice a month']),
          priceCard(p, 'Core', '$79 / mo', 'Two classes a week.', ['8 classes per month', 'Access to the training app', 'Flexible pause anytime']),
        ]),
      ]),
    ]),
    ctaBand(p, 'Your first week is on us', 'Come try a class, meet the coaches and feel the space.', 'Claim free week'),
    footer(p, 'FORM STUDIO', 'Stronger, together.'),
  ], 'Form Studio — Train with intention');
}

function buildPhotography(): Project {
  const p: Palette = {
    bg: '#0e0e11',
    surface: '#17171d',
    border: '#2d2d38',
    text: '#f5f5f7',
    muted: '#a0a0b0',
    accent: '#c084fc',
    accentText: '#1a0c26',
    heroBg: 'linear-gradient(135deg, #2a1740 0%, #0e0e11 60%)',
  };
  return withPages(baseProject('Lumen Studio'), [
    navbar(p, 'LUMEN', ['Work', 'About', 'Contact'], 'Book a shoot'),
    heroCentered(p, 'Editorial photography', 'Light, held still.', 'Portraits, architecture and brand stories made with patience and a clear point of view.', 'Book a shoot', 'View gallery'),
    el('section', '', { padding: '80px 32px' }, {}, [
      el('container', '', { 'max-width': '1120px', margin: '0 auto' }, {}, [
        el('heading', 'Selected series', { 'font-size': '36px', color: p.text, 'margin-bottom': '32px', 'text-align': 'center' }, { level: 'h2' }),
        galleryStrip(p, ['Quiet Hours · Portrait', 'Concrete & Sun · Architecture', 'Atelier No. 4 · Brand']),
      ]),
    ]),
    featureGrid(p, 'How we work', 'Calm on set, considered in the edit.', [
      { icon: 'star', title: 'Natural light first', desc: 'Honest texture and atmosphere rather than heavy retouching.' },
      { icon: 'layout', title: 'Art direction', desc: 'From moodboard to final frame, every detail has a reason.' },
      { icon: 'check', title: 'Full usage rights', desc: 'Clear licensing delivered with every final gallery.' },
    ]),
    footer(p, 'LUMEN STUDIO', 'Light, held still.'),
  ], 'Lumen Studio — Light, held still');
}

export const PRO_TEMPLATES: TemplateMeta[] = [
  {
    id: 'restaurant',
    name: 'Restaurant & Menu',
    category: 'Food & Drink',
    description: 'Warm dining site with seasonal menu page and reservation CTA.',
    gradient: 'linear-gradient(135deg,#3a1c0f 0%,#e07a3d 65%,#fcd34d 120%)',
    accent: '#e07a3d',
    tags: ['restaurant', 'menu', 'hospitality', 'food', 'multi-page'],
    build: buildRestaurant,
  },
  {
    id: 'event',
    name: 'Conference Event',
    category: 'Events',
    description: 'Event landing page with speakers, schedule and ticket CTA.',
    gradient: 'linear-gradient(135deg,#0a1e33 0%,#38bdf8 65%,#a5f3fc 120%)',
    accent: '#38bdf8',
    tags: ['conference', 'schedule', 'speakers', 'tickets'],
    build: buildEvent,
  },
  {
    id: 'academy',
    name: 'Course Academy',
    category: 'Education',
    description: 'Online courses site with catalog, benefits and enrollment.',
    gradient: 'linear-gradient(135deg,#0d2b23 0%,#34d399 65%,#a7f3d0 120%)',
    accent: '#34d399',
    tags: ['courses', 'education', 'learning', 'catalog'],
    build: buildAcademy,
  },
  {
    id: 'nonprofit',
    name: 'Nonprofit Impact',
    category: 'Nonprofit',
    description: 'Mission-led site with impact pillars and donation CTA.',
    gradient: 'linear-gradient(135deg,#2c0f25 0%,#f472b6 65%,#fbcfe8 120%)',
    accent: '#f472b6',
    tags: ['charity', 'mission', 'donate', 'community'],
    build: buildNonprofit,
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    category: 'Real Estate',
    description: 'Property showcase with featured listings and agent CTA.',
    gradient: 'linear-gradient(135deg,#1b2a36 0%,#e2b06a 70%,#fde68a 120%)',
    accent: '#e2b06a',
    tags: ['property', 'homes', 'listings', 'agency'],
    build: buildRealEstate,
  },
  {
    id: 'fitness',
    name: 'Fitness Studio',
    category: 'Wellness',
    description: 'Studio site with class pillars and membership pricing.',
    gradient: 'linear-gradient(135deg,#1d2a0c 0%,#a3e635 65%,#d9f99d 120%)',
    accent: '#a3e635',
    tags: ['gym', 'classes', 'membership', 'wellness', 'pricing'],
    build: buildFitness,
  },
  {
    id: 'photography',
    name: 'Photography Portfolio',
    category: 'Portfolio',
    description: 'Editorial gallery portfolio with series and booking CTA.',
    gradient: 'linear-gradient(135deg,#1c102e 0%,#c084fc 65%,#e9d5ff 120%)',
    accent: '#c084fc',
    tags: ['photography', 'gallery', 'editorial', 'creative'],
    build: buildPhotography,
  },
];
