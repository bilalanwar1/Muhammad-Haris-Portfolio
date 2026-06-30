export const siteConfig = {
  name: 'Muhammad Haris',
  title: 'Full-Stack Developer',
  tagline: 'I craft fast, accessible web experiences with clean code and thoughtful design.',
  email: 'hello@muhammadharis.dev',
  location: 'Pakistan',
  social: {
    github: 'https://github.com/muhammadharis',
    linkedin: 'https://linkedin.com/in/muhammadharis',
    twitter: 'https://twitter.com/muhammadharis',
  },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs'],
  },
  {
    category: 'Tools',
    items: ['Git', 'Docker', 'Figma', 'Vercel', 'CI/CD'],
  },
];

export const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack online store with cart, checkout, and admin dashboard. Built with Next.js, Stripe, and PostgreSQL.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    href: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    title: 'Task Management App',
    description:
      'Real-time collaborative task board with drag-and-drop, team workspaces, and activity feeds.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    href: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    title: 'Weather Dashboard',
    description:
      'Location-aware weather app with 7-day forecasts, interactive maps, and saved favorite cities.',
    tags: ['Next.js', 'OpenWeather API', 'Tailwind CSS'],
    href: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    title: 'Portfolio CMS',
    description:
      'Headless CMS for developers to manage portfolio content with a clean markdown editor.',
    tags: ['Next.js', 'Sanity', 'TypeScript'],
    href: 'https://github.com',
    featured: false,
  },
];

export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'Freelance',
    period: '2023 — Present',
    description:
      'Building custom web applications for startups and small businesses, from MVPs to production-ready platforms.',
  },
  {
    role: 'Frontend Developer',
    company: 'Tech Studio',
    period: '2021 — 2023',
    description:
      'Developed responsive interfaces and component libraries, improving page load times by 40% across client projects.',
  },
  {
    role: 'Web Developer Intern',
    company: 'Digital Agency',
    period: '2020 — 2021',
    description:
      'Contributed to client websites using React and WordPress, learning best practices in accessibility and SEO.',
  },
];

export const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Completed' },
  { value: '15+', label: 'Happy Clients' },
];
