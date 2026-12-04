import type { Project } from '../features/projects/types';

export const projects: readonly Project[] = [
  {
    id: 'lan-media',
    slug: 'lan-media',
    title: 'LAN_Media',
    subtitle: 'LAN-based Multimedia Communication Platform',
    shortDescription: 'Developed and integrated backend and real-time communication components for a LAN-priority multimedia communication platform.',
    contributions: [
      { label: 'Backend Development', description: 'Implemented backend components using Node.js, TypeScript, and Express, following a layered architecture with routes, controllers, services, and repositories.' },
      { label: 'Real-time Communication', description: 'Developed WebSocket-based communication features supporting chat messaging, online presence, and WebRTC call signaling.' },
      { label: 'Database Engineering', description: 'Worked on MySQL schema design, database migrations, connection pooling, and parameterized repository queries.' },
      { label: 'System Integration', description: 'Integrated React frontend clients with backend HTTP APIs and WebSocket services, connecting application workflows with MySQL and local file storage.' },
    ],
    technicalHighlights: [
      'Cookie-based session authentication for HTTP and WebSocket connections',
      'Real-time chat and presence event handling',
      'WebRTC signaling through WebSocket',
      'MySQL-backed user, session, conversation, and message data',
      'HTTP-based file upload and download with local server-side storage',
    ],
    categoryId: 'software-engineering-backend-development',
    technologies: ['Node.js', 'TypeScript', 'Express', 'React', 'WebSocket', 'MySQL'],
    links: [
      {
        id: 'repository',
        label: 'GitHub repository',
        href: 'https://github.com/Duc-HUST-ET1/LAN_Media',
        kind: 'github',
        target: 'new-tab',
      },
    ],
    featured: false,
    visibility: 'published',
    role: 'Backend & System Integration Developer',
  },
];
