/** Add live demo and repo URLs when you have them. */
export const projects = [
    {
    id: 'glossapp',
    title: 'GlossApp — Car Wash Management System',
    team: 'Team of 2',
    bullets: [
      'Cross-platform Full-stack car wash management usingReact Native (Expo), with bilingual support (Georgian/English).' ,
      'Node.js + Express REST API integrated with PostgreSQL and Prisma ORM, implementing database operations, automated pricing, and business logic.',
      'Implemented JWT authentication, role-based access control, and features including vehicle lookup, payment tracking, and dashboard analytics in a two-developer team.',
  
    ],
    image: '/projects/gloss.png',
    tags: [
      'React Native',
      'Expo',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'JWT',
    ],
    links: {
      live: null,
      presentation: '/presentations/GlossApp Car Wash Management System.pdf',
      repo: 'https://github.com/AnnaUbilava1/GlossApp.git',
    },
    featured: true,
  },
   {
    id: 'events-board',
    title: 'Events Board',
    team: 'Team of 3',
    bullets: [
      'Full-stack event-sharing web app with real-time listing, filtering, and sorting.',
      'RESTful APIs for events, categories, users, comments, and ratings.',
      'Implemented user authentication and authorization.',
      'React hooks and Context for state management and a seamless user experience.',
      'Test cases for backend and frontend.',
      'Deployed via AWS Amplify with CI/CD.',
    ],
    image: '/projects/events.png',
    tags: ['React', 'TypeScript', 'MongoDB', 'AWS Amplify', 'REST API'],
    links: {
      live: 'https://main.d1r03isbgzcqje.amplifyapp.com',
      repo: 'https://github.com/Anna-Ubilava-I2SEPC/community-events-board.git',
    },
    featured: true,
  },
  {
    id: 'villa-rental',
    title: 'Villa Rental Web App',
    team: 'Solo Project',
    bullets: [
      'Responsive villa rental website with modern UI and optimized performance.',
      'Built with React and Vite.',
      'Deployed on Vercel for cross-device compatibility.',
    ],
    image: '/projects/villa.png',
    tags: ['JavaScript', 'React', 'Vite', 'Vercel'],
    links: {
      live: 'https://basalt-villas-website.vercel.app',
      repo: 'https://github.com/AnnaUbilava1/basalt-villas-website.git',
    },
    featured: true,
  },
  {
    id: 'sales-platform',
    title: 'Sales Platform',
    team: 'Solo Project',
    bullets: [
      'E-commerce style platform with product listing, filtering, sorting, and cart functionality.',
      'My first web project, focusing on responsive UI and basic authorization.',
    ],
    image: '',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    links: {
      live: 'https://sales-platform-web.vercel.app',
      repo: 'https://github.com/AnnaUbilava1/SalesPlatformWeb.git',
    },
    featured: false,
  },
  {
    id: 'Expenses-Tracker',
    title: 'Expenses Tracker',
    team: 'Solo Project',
    bullets: [
      'A Laravel-based expense management application featuring CRUD operations for expenses and collections, expense categorization, filtering, and status tracking.',
      'Implemented database relationships using Eloquent ORM, user authentication with Laravel Breeze, receipt image uploads, and a basic REST API with JSON responses.',
    ],
    image: '',
    tags: ['Laravel', 'PHP', 'MariaDB',],
    links: {
      repo: 'https://github.com/AnnaUbilava1/expenses-app.git',
    },
    featured: false,
  },
]
