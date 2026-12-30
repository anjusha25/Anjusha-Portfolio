export const projectCategories = ['All', 'Backend', 'AI & Full-Stack'];

/**
 * Real projects belonging to Anjusha B S with exact GitHub repository URLs and tech stacks.
 */
export const projects = [
  {
    id: 'cakes-project',
    index: '01',
    title: 'Cakes Project',
    subtitle: 'Backend project for a cakes website',
    category: 'Backend',
    role: 'Backend Developer',
    image: '/images/projects/cakes-project.png',
    tags: ['Python', 'Django', 'Django REST Framework'],
    summary:
      'A backend project for a cakes website built with Python, Django, and Django REST Framework.',
    focus:
      'Structured Django backend development and REST API endpoints built with Python and Django REST Framework.',
    highlights: [],
    ctaLabel: 'View Backend Code',
    repoUrl: 'https://github.com/anjusha25/Cakes---Project',
    accent: 'from-[#230912] via-[#0c0c0f] to-[#121216]',
  },
  {
    id: 'project-planner',
    index: '02',
    title: 'Project Planner',
    subtitle: 'Backend project & task management API',
    category: 'Backend',
    role: 'Backend Developer',
    image: '/images/projects/project-planner.png',
    tags: ['Python', 'Django', 'Django REST Framework'],
    summary:
      'A backend project involving project management, task management, coordinator/developer roles, and developer assignment.',
    focus:
      'Designing role-aware REST APIs supporting project coordination, task filtering, and developer assignment workflows.',
    highlights: [
      'Project and task management',
      'Coordinator and developer roles',
      'Developer assignment',
      'Task filtering',
      'REST API development',
    ],
    ctaLabel: 'View Source Code',
    repoUrl: 'https://github.com/anjusha25/Project-Planner',
    accent: 'from-[#16101b] via-[#0c0c0f] to-[#1f0a12]',
  },
  {
    id: 'zivora',
    index: '03',
    title: 'Zivora',
    subtitle: 'AI-powered full-stack chat application',
    category: 'AI & Full-Stack',
    role: 'Full Stack Developer',
    image: '/images/projects/zivora.png',
    tags: ['Python', 'Django', 'DRF', 'MySQL 8.0', 'React', 'Vite', 'Google Gemini', 'JWT'],
    summary:
      'A full-stack AI chat application powered by Google Gemini, built with React, Vite, Django REST Framework, and MySQL 8.0. Features secure JWT authentication.',
    focus:
      'Connecting an interactive React + Vite frontend to a Django REST Framework backend, MySQL 8.0 database, Google Gemini AI, and secure JWT authentication.',
    highlights: [
      'Google Gemini powered AI chat',
      'Secure JWT authentication',
      'Django REST Framework backend',
      'MySQL 8.0 database',
      'Interactive React & Vite frontend',
    ],
    ctaLabel: 'View Source Code',
    repoUrl: 'https://github.com/anjusha25/Zivora-AI-Assistant',
    accent: 'from-[#200710] via-[#09090b] to-[#141418]',
  },
];
