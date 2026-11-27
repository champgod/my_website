// All of the site's text lives here. Edit this file to update the website —
// no need to touch the components.

export const profile = {
  name: 'Pranav',
  tagline: "Welcome to my website! Here you'll find stuff about me that I believe to be worth your time.",
  showPhoto: true, // photo is src/assets/hero.png — replace that file with your own
  links: [
    { label: 'GitHub', href: 'https://github.com/champgod' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranav-talatam' },
    { label: 'Email', href: 'mailto:talatampranav@berkeley.edu' },
  ],
}

export const about = {
  paragraphs: [
    "Hi, I'm Pranav. Write a sentence or two here about who you are and what you're working on right now.",
    'Add another paragraph about what you care about, what you study, or what you do for fun.',
  ],
  facts: [
    { label: 'Based in', value: 'Your city' },
    { label: 'Currently', value: 'Studying / working at …' },
    { label: 'Interests', value: 'Code, music, writing' },
  ],
}

export const projects = [
  {
    title: 'This website',
    description: 'My personal site, built with React and Vite.',
    tags: ['React', 'Vite', 'CSS'],
    link: 'https://github.com/champgod/my_website',
  },
  {
    title: 'Project two',
    description: 'A short description of what it does and why you built it.',
    tags: ['Python'],
    link: null,
  },
  {
    title: 'Project three',
    description: 'What problem it solves, what you learned, or what makes it interesting.',
    tags: ['JavaScript', 'API'],
    link: null,
  },
]

export const songs = [
  { title: 'Song title', artist: 'Artist', note: 'Why it’s worth a listen.', link: null },
  { title: 'Song title', artist: 'Artist', note: 'The moment at 2:14.', link: null },
  { title: 'Song title', artist: 'Artist', note: 'Best on a late-night drive.', link: null },
]

export const thoughts = [
  {
    title: 'A first thought',
    date: '2026-11-27',
    body: 'Short-form writing goes here — an idea, an opinion, something you learned this week.',
  },
  {
    title: 'Another one',
    date: '2026-11-20',
    body: 'Each entry can be a few sentences. Newest at the top.',
  },
]
