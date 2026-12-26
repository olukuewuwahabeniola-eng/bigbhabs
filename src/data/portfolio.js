export const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
]

export const socialLinks = [
  { label: 'GitHub', href: '#', icon: 'github' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'X', href: '#', icon: 'x' },
  { label: 'Email', href: 'mailto:hello@bigbhabs.dev', icon: 'mail' },
]

export const heroContent = {
  brand: 'BIGBHABS',
  role: 'Full-Stack Web Developer',
  headline: 'I craft polished digital experiences for the modern web.',
  description:
    'Full-stack developer building fast, elegant interfaces and reliable web products—from first sketch through ship.',
  primaryCta: { label: 'View Projects', href: '/#projects' },
  secondaryCta: { label: "Let's Talk", href: '/#contact' },
}

export const aboutContent = {
  heading: 'About Me',
  paragraphs: [
    'BIGBHABS is a full-stack web developer focused on building complete digital products—responsive interfaces on the frontend, solid systems on the backend, and the APIs and databases that connect them.',
    'Work spans the full development cycle: shaping ideas into clear requirements, designing usable interfaces, integrating services, and shipping applications that hold up in real use. Practical problem-solving and steady learning keep each build moving from concept to a working product.',
    'AI-assisted tools support parts of the workflow—research, drafting, and faster iteration—while core craft remains in architecture, implementation, and delivery.',
  ],
}

export const whatIBuild = [
  {
    title: 'Full-Stack Web Applications',
    description:
      'End-to-end web products with cohesive UI, application logic, and data layers built to work together.',
  },
  {
    title: 'E-commerce Platforms',
    description:
      'Storefronts and shopping flows designed for clear browsing, product discovery, and reliable checkout experiences.',
  },
  {
    title: 'Educational Platforms',
    description:
      'Learning spaces for materials, resources, and student engagement—structured for clarity and ongoing use.',
  },
  {
    title: 'Admin Dashboards',
    description:
      'Operational interfaces that surface key data and actions so teams can manage products with less friction.',
  },
  {
    title: 'API and Database Integrations',
    description:
      'Connected systems that move data securely between services, applications, and persistent storage.',
  },
  {
    title: 'Responsive Websites',
    description:
      'Polished marketing and content sites that stay readable, fast, and consistent across devices.',
  },
]

/** @typedef {'live' | 'development'} ProjectStatus */

/**
 * @typedef {{ group: string, items: string[] }} TechGroup
 */

/**
 * Flatten grouped technology stacks for compact card/preview tags.
 * @param {TechGroup[] | string[] | undefined} technologies
 * @returns {string[]}
 */
export function flattenTechnologies(technologies = []) {
  if (!technologies.length) return []
  if (typeof technologies[0] === 'string') return /** @type {string[]} */ (technologies)
  return /** @type {TechGroup[]} */ (technologies).flatMap((group) => group.items)
}

/**
 * Featured projects — central source of truth for cards and detail pages.
 * Technologies are grouped; frontend-only projects omit Backend/Database groups.
 */
export const projects = [
  {
    id: 'agrilearn',
    title: 'AgriLearn',
    status: 'live',
    tagline: 'Educational platform for agriculture students',
    description:
      'An educational and academic support platform designed for students of the Faculty of Agriculture. It provides a centralized environment for accessing academic resources, interacting with other students, monitoring learning progress and receiving AI-powered academic assistance.',
    overview:
      'An educational and academic support platform designed for students of the Faculty of Agriculture. It provides a centralized environment for accessing academic resources, interacting with other students, monitoring learning progress and receiving AI-powered academic assistance.',
    purpose:
      'To make academic resources more accessible, encourage student collaboration and provide intelligent learning support while helping agricultural students stay organized and track their academic development.',
    features: [
      'Lecture notes and academic materials',
      'Past questions and learning resources',
      'Student community and communication',
      'AI-powered academic assistant',
      'Learning progress tracking',
    ],
    technologies: [
      {
        group: 'Frontend',
        items: ['React 19', 'JavaScript', 'Vite 8', 'React Router 7'],
      },
      {
        group: 'Backend',
        items: ['Node.js', 'Express 5'],
      },
      {
        group: 'Database',
        items: ['MongoDB', 'Mongoose'],
      },
      {
        group: 'Styling',
        items: ['Vanilla CSS'],
      },
      {
        group: 'Integrations',
        items: ['Socket.IO', 'Cloudinary', 'Google Gemini', 'Nodemailer'],
      },
      {
        group: 'Other',
        items: ['PDF.js', 'React Markdown', 'JWT', 'Multer'],
      },
    ],
    url: 'https://myagrilearn.vercel.app/',
    github: 'https://github.com/olukuewuwahabeniola-eng/Agrilearn',
    image: '/projects/agrilearn.jpg',
    imageAlt: 'AgriLearn homepage — educational platform for Faculty of Agriculture students',
    tone: 'moss',
  },
  {
    id: 'surprisesphere',
    title: 'SurpriseSphere',
    status: 'development',
    tagline: 'Fashion e-commerce platform',
    description:
      'A fashion e-commerce platform designed to help customers explore fashion products, discover collections and make product enquiries.',
    overview:
      'A fashion e-commerce platform designed to help customers explore fashion products, discover collections and make product enquiries.',
    purpose:
      'To give fashion businesses an organized online presence where products can be showcased professionally while making product discovery and customer enquiries easier.',
    features: [
      'Product categories and collections',
      'Organized product displays',
      'WhatsApp-based purchase enquiries',
      'Administrative product management',
    ],
    technologies: [
      {
        group: 'Frontend',
        items: ['React 19', 'JavaScript', 'Vite 8', 'React Router 7'],
      },
      {
        group: 'Backend',
        items: ['Node.js', 'Express 5'],
      },
      {
        group: 'Database',
        items: ['MongoDB', 'Mongoose'],
      },
      {
        group: 'Styling',
        items: ['Vanilla CSS'],
      },
      {
        group: 'Integrations',
        items: ['Cloudinary', 'Axios', 'Recharts', 'WhatsApp'],
      },
      {
        group: 'Other',
        items: ['JWT', 'bcryptjs', 'Multer', 'Helmet'],
      },
    ],
    url: 'https://surprisesphere.vercel.app/',
    github: 'https://github.com/olukuewuwahabeniola-eng/surprisesphere',
    image: '/projects/surprisesphere.jpg',
    imageAlt: 'SurpriseSphere storefront — fashion e-commerce homepage',
    tone: 'ember',
  },
  {
    id: 'lagos-lux',
    title: 'Lagos Lux',
    status: 'live',
    tagline: 'Furniture and interior furnishings',
    description:
      'A furniture-focused website showcasing furniture products and furnishing solutions for modern living spaces.',
    overview:
      'A furniture-focused website showcasing furniture products and furnishing solutions for modern living spaces.',
    purpose:
      'To help customers explore furniture designs, discover available furnishing options and view products that can enhance their homes and interior spaces.',
    features: [
      'Wardrobes',
      'Bed frames',
      'Dining tables',
      'Kitchen cabinets',
      'Organized furniture displays',
    ],
    technologies: [
      {
        group: 'Frontend',
        items: ['React 19', 'TypeScript', 'Vite 8'],
      },
      {
        group: 'Routing',
        items: ['React Router 7'],
      },
      {
        group: 'Styling',
        items: ['Vanilla CSS', 'CSS custom properties'],
      },
      {
        group: 'Integrations',
        items: [
          'Unsplash images',
          'WhatsApp',
          'Email and telephone links',
        ],
      },
    ],
    url: 'https://lagos-lux.vercel.app/',
    github: 'https://github.com/olukuewuwahabeniola-eng/lagos-lux',
    image: '/projects/lagos-lux.jpg',
    imageAlt: 'Lagos Lux homepage — premium furniture website',
    tone: 'slate',
  },
  {
    id: 'lagos-lux-fashion',
    title: 'Lagos Lux Fashion',
    status: 'live',
    tagline: 'Menswear and kaftan fashion',
    description:
      "A men's fashion website showcasing kaftans and contemporary menswear styles through a dedicated online shopping experience.",
    overview:
      "A men's fashion website showcasing kaftans and contemporary menswear styles through a dedicated online shopping experience.",
    purpose:
      'To provide a dedicated online platform where customers can explore menswear styles, view kaftan collections and discover fashion pieces in an organized and visually appealing way.',
    features: [
      "Men's fashion collections",
      'Kaftan showcases',
      'Product categories',
      'Fashion product displays',
      'WhatsApp enquiries',
    ],
    technologies: [
      {
        group: 'Frontend',
        items: ['React 19', 'JavaScript', 'Vite 8'],
      },
      {
        group: 'Routing',
        items: ['React Router 7'],
      },
      {
        group: 'Styling',
        items: ['Tailwind CSS 4'],
      },
      {
        group: 'Animation',
        items: ['Framer Motion', 'GSAP'],
      },
      {
        group: 'Integrations',
        items: ['Pexels images', 'WhatsApp'],
      },
    ],
    url: 'https://lagoslux-fashion.vercel.app/',
    github: 'https://github.com/olukuewuwahabeniola-eng/luxmen',
    image: '/projects/lagos-lux-fashion.jpg',
    imageAlt: 'Lagos Lux Fashion homepage — men\'s kaftan fashion website',
    tone: 'gold',
  },
  {
    id: 'neeyah-berries',
    title: 'Neeyah and Berries',
    status: 'live',
    tagline: 'Food and beverage brand site',
    description:
      "A food and beverage website showcasing parfait, yoghurt-based treats and other refreshing products, with an attractive presentation of the brand's offerings.",
    overview:
      "A food and beverage website showcasing parfait, yoghurt-based treats and other refreshing products, with an attractive presentation of the brand's offerings.",
    purpose:
      "To establish an attractive online presence for the brand, showcase its unique product offerings and make it easier for customers to discover and enquire about its products.",
    features: [
      'Parfait and yoghurt product showcases',
      'Product presentation and collections',
      'Food and beverage branding',
      'Product discovery and enquiries',
    ],
    technologies: [
      {
        group: 'Frontend',
        items: ['React 19', 'TypeScript', 'Vite 8'],
      },
      {
        group: 'Styling',
        items: ['Vanilla CSS'],
      },
      {
        group: 'Animation',
        items: ['Framer Motion'],
      },
    ],
    url: 'https://neeyah-and-berries.vercel.app/',
    github: 'https://github.com/olukuewuwahabeniola-eng/Neeyah-Parfait-and-Yoghurt',
    image: '/projects/neeyah-berries.jpg',
    imageAlt: 'Neeyah and Berries homepage — parfait and yoghurt brand site',
    tone: 'bronze',
  },
]

export const statusLabels = {
  live: 'Live',
  development: 'In Development',
}

export function projectPath(id) {
  return `/projects/${id}`
}

export function getProjectById(id) {
  return projects.find((project) => project.id === id) ?? null
}

export function getAdjacentProjects(id) {
  const index = projects.findIndex((project) => project.id === id)
  if (index === -1) return { previous: null, next: null }

  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  }
}

/** Marquee-compatible view of featured projects */
export const projectPreviews = projects.map((project) => ({
  id: project.id,
  title: project.title,
  status: project.status,
  tagline: project.tagline,
  href: projectPath(project.id),
  tone: project.tone,
  image: project.image,
  imageAlt: project.imageAlt,
}))

/** Counts derived only from `projects` — no invented metrics. */
export function getPortfolioStats(list = projects) {
  const live = list.filter((project) => project.status === 'live').length
  const development = list.filter(
    (project) => project.status === 'development',
  ).length

  return [
    { label: 'Projects', value: list.length },
    { label: 'Live', value: live },
    { label: 'In development', value: development },
  ].filter((stat) => Number.isFinite(stat.value) && stat.value > 0)
}
