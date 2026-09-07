import resumeFile from '../assets/Anwar_Hosen_CV.pdf';

// Rotating job titles for the hero (typed/erased in a loop, in this order).
export const roles = ['Frontend Developer', 'Frontend Engineer', 'Fullstack Developer'];

export const personal = {
  name: 'Anwar Hosen',
  role: 'Frontend Developer — React & WordPress',
  eyebrow: '👋 Hi, I\'m',
  tagline:
    'Lead developer on Ablocks (30+ Gutenberg blocks) — I build fast, reliable WordPress plugins with React.',
  email: 'anwarhosen.dev@gmail.com',
  phone: '01885-812649',
  location: 'Uttara, Dhaka',
  resumeUrl: resumeFile,
  resumeFileName: 'Anwar_Hosen_CV.pdf',
  social: {
    github: 'https://github.com/Anwar1477',
    linkedin: 'https://www.linkedin.com/in/hosen-anwar/',
    email: 'mailto:anwarhosen.dev@gmail.com',
  },
};

// Small factual highlights derived from the content below — used for the hero
// stats strip. Keep these in sync with experience / education if they change.
export const stats = [
  { value: '3+', label: 'Years building React + WordPress' },
  { value: '30+', label: 'Gutenberg blocks shipped on Ablocks' },
  { value: '8+', label: 'Plugins & add-ons contributed to' },
  { value: '3.82', label: 'CGPA in Computer Science (of 4.00)' },
];

export const about = {
  heading: 'About Me',
  paragraphs: [
    "I'm a Frontend Developer with three years of experience building React-based WordPress plugins at Kodezen Ltd. Most of that time has gone into Ablocks, a Gutenberg block-building plugin I lead development on — it now ships around 30 production blocks used by real WordPress sites every day.",
    "Alongside that, I've independently built three add-ons for Academy LMS, handling everything from the UI to the backend integration that powers them. I like owning a feature end-to-end: understanding what a user actually needs, designing an interface around it, and wiring it up to work reliably in production — not just in a demo.",
    "What I enjoy most is turning messy, complex requirements into clean, reusable interfaces that other developers can build on top of. That's shaped how I approach every plugin and add-on I ship — fewer one-off hacks, more components that hold up over time.",
    "Outside of work, I'm exploring Next.js and TypeScript to round out my stack, and I hold a Computer Science degree with a thesis on using machine learning to predict COVID-19 from patient symptoms — a reminder that I like solving problems wherever they show up, not just in the browser.",
  ],
};

export const experience = [
  {
    company: 'Kodezen Ltd',
    role: 'React Developer',
    period: 'Sep 2023 — Present',
    current: true,
    highlights: [
      'Lead developer on Ablocks — a Gutenberg block-building plugin with ~30 production blocks, driving ongoing feature development and bug fixing.',
      'Independently built 3 Academy LMS add-ons end-to-end: Gradebook, Notifications, and Google Classroom integration.',
      "Built the front-end for StoreEngine's EU VAT & Compliance add-on and its Webhooks add-on.",
      'Built the ACF field-creation feature for Easy Content Manager.',
      'Independently built every block for Easy Mail Builder, a drag-and-drop email template builder currently pending WordPress.org approval.',
      'Ongoing bug fixing and maintenance across GemBooking, ZenCommunity, and QuizPress.',
    ],
  },
  {
    company: 'Ishaify Ltd',
    role: 'E-Commerce IT Executive',
    period: 'Jan 2022 — Jul 2022',
    current: false,
    highlights: [
      'Managed product content, listings, deletions, and quantity updates across Amazon, eBay, and Walmart marketplaces.',
    ],
  },
];

export const projects = [
  {
    name: 'Ablocks',
    subtitle: 'Gutenberg Page Builder Plugin — Lead Developer',
    description:
      'An Elementor-style block builder for the WordPress block editor. I lead development on the plugin, having built and maintained around 30 production Gutenberg blocks that let users design pages visually without touching code.',
    tech: ['React', 'JavaScript (ES6+)', 'WordPress REST API', 'Gutenberg', 'PHP'],
    link: 'https://wordpress.org/plugins/ablocks/',
    linkLabel: 'View on WordPress.org',
    imageKey: 'ablocks',
  },
  {
    name: 'Academy LMS',
    subtitle: 'WordPress LMS Plugin — Add-on Developer',
    description:
      'A full learning-management plugin for WordPress. I independently built three add-ons for it: a Gradebook system for tracking student performance, a Notifications system for course events, and a Google Classroom integration for syncing courses.',
    tech: ['React', 'Redux', 'WordPress REST API', 'PHP', 'MySQL'],
    link: 'https://wordpress.org/plugins/academy/',
    linkLabel: 'View on WordPress.org',
    imageKey: 'academy-lms',
  },
  {
    name: 'StoreEngine',
    subtitle: 'WooCommerce-style eCommerce Plugin — Add-on Frontend',
    description:
      'Built the front-end for two StoreEngine add-ons: EU VAT & Compliance, which handles VAT number validation and region-based tax compliance, and Webhooks, which lets merchants trigger external integrations on store events.',
    tech: ['React', 'JavaScript (ES6+)', 'REST API Integration', 'Tailwind CSS'],
    link: 'https://wordpress.org/plugins/storeengine/',
    linkLabel: 'View on WordPress.org',
    imageKey: 'storeengine',
  },
  {
    name: 'Easy Content Manager',
    subtitle: 'WordPress Content Plugin — ACF Feature',
    description:
      'Built the ACF (Advanced Custom Fields) field-creation feature, giving users a visual way to create and manage custom fields for their content types directly inside the plugin.',
    tech: ['React', 'JavaScript', 'WordPress Plugin Architecture'],
    link: 'https://wordpress.org/plugins/easy-content-manager/',
    linkLabel: 'View on WordPress.org',
    imageKey: 'easy-content-manager',
  },
  {
    name: 'Easy Mail Builder',
    subtitle: 'Drag-and-Drop Email Template Builder',
    description:
      'Independently built every block for this drag-and-drop email template builder, giving users a visual editor to design responsive email templates. Currently pending approval on WordPress.org.',
    tech: ['React', 'JavaScript (ES6+)', 'Drag & Drop APIs'],
    link: null,
    linkLabel: 'Pending WordPress.org Approval',
    imageKey: 'easy-mail-builder',
  },
];

export const education = [
  {
    school: 'Shanto Mariam University of Creative Technology',
    degree: 'B.Sc. (Hons) in Computer Science & Engineering',
    period: '2017 — 2021',
    detail: 'CGPA 3.82 / 4.00',
    thesis:
      'Thesis: "A Machine Learning Approach to Predict COVID-19 Based on the Symptoms of Infected People"',
  },
  {
    school: 'Agriculture University College',
    degree: 'Higher Secondary Certificate',
    period: 'Passed 2015',
    detail: null,
    thesis: null,
  },
  {
    school: 'Kalir Bazar High School',
    degree: 'Secondary School Certificate',
    period: 'Passed 2013',
    detail: null,
    thesis: null,
  },
];

export const skills = [
  {
    category: 'Front-End',
    wide: true,
    items: [
      'React.js',
      'Redux',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3 / SASS / SCSS',
      'Tailwind CSS',
      'Chakra UI',
      'Bootstrap',
      'Formik',
      'Next.js',
      'TypeScript',
    ],
  },
  {
    category: 'Back-End / Languages',
    items: ['PHP', 'MySQL', 'MongoDB', 'Express.js'],
  },
  {
    category: 'WordPress',
    items: ['Gutenberg Block Development', 'Plugin Architecture', 'REST API Integration'],
  },
  {
    category: 'Tools',
    items: ['Git / GitHub', 'Figma', 'Jira', 'Slack', 'Notion'],
  },
  {
    category: 'AI-Assisted Development',
    items: ['Claude', 'Amazon Q', 'Antigravity', 'ChatGPT'],
  },
];

export const certifications = [
  { name: 'Complete Web Development', issuer: 'Programming Hero' },
  { name: 'Redux', issuer: 'Udemy' },
  { name: 'JavaScript / jQuery', issuer: 'Udemy' },
  { name: 'React ES6', issuer: 'Udemy' },
];

export const navLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
];
