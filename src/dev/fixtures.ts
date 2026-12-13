import type { PortfolioContent } from '../content/types';
import { portfolioContent } from '../content';
import panorama from './panorama.svg';
import tall from './tall.svg';

export const dataModes = ['demo', 'worst', 'empty', 'one', 'huge'] as const;
export type DataMode = typeof dataModes[number];

export function readDataMode(): DataMode {
  const value = new URLSearchParams(window.location.search).get('data');
  return dataModes.find(mode => mode === value) ?? 'demo';
}

const worst: PortfolioContent = {
  ...portfolioContent,
  profile: {
    name: 'Aleksandra Wiśniewska-Kowalczyk',
    headline: 'Senior Product Design Engineer, Platform Infrastructure',
    shortIntroduction: 'Đặng Thị Ngọc Hân · 王秀英 · 👩🏽‍💻 Priya. Building inclusive tools across languages, devices, and infrastructure.',
    biography: 'A realistic long-form biography with Vietnamese diacritics: Những kết nối bền vững bắt đầu từ sự thấu hiểu.\n\nDocumentation: https://example.com/workspaces/platform-infrastructure/projects/communication-and-accessibility/research-and-development',
    location: 'Thành phố Hồ Chí Minh, Việt Nam · Remote across time zones',
    availabilityStatus: 'open-to-opportunities',
    image: { src: '/__missing-portrait__.jpg', alt: 'Portrait with an intentionally unavailable image' },
    resumeLink: { id: 'cv', label: 'Download curriculum vitae and selected engineering work', href: 'https://example.com/curriculum-vitae', kind: 'download', target: 'new-tab' },
  },
  projects: [
    {
      ...portfolioContent.projects[0],
      id: 'worst-long', slug: 'worst-long',
      title: 'Real-time Communication & Infrastructure for Distributed Research Teams',
      subtitle: 'Benachrichtigungseinstellungen — Paramètres de confidentialité et de sécurité',
      shortDescription: 'A communication platform for distributed research teams, with chat, presence, file exchange, and application integration. This description intentionally covers more than one line to check readability in a narrow card.',
      coverImage: { src: '/__missing-project__.jpg', alt: 'An intentionally unavailable project cover' },
      technologies: ['TypeScript', 'customer-feedback-from-enterprise-onboarding', 'WebSocket', 'MySQL', 'React', 'Node.js', 'Express', 'WebRTC', 'CSS', 'HTML', 'Vitest', 'Playwright'],
      links: [{ id: 'long', label: 'Read implementation notes and architectural decisions', href: 'https://example.com/projects/platform', kind: 'documentation', target: 'new-tab' }],
      featured: true,
    },
    { id: 'short', slug: 'short', title: 'J', shortDescription: 'One-letter title. Optional fields intentionally omitted.', visibility: 'published' },
    { id: 'international', slug: 'international', title: '王秀英 · Đặng Thị Ngọc Hân', shortDescription: 'Multilingual text and Vietnamese diacritics should remain readable at 200% text size.', tags: ['👩🏽‍💻 developer tools', 'بحث وتطوير'], visibility: 'published', coverImage: { src: panorama, alt: 'Panoramic test cover', width: 4000, height: 200 } },
    { id: 'literal', slug: 'literal', title: 'Interfaces & data <b>literal text</b>', shortDescription: 'A pasted description with **markdown** and <script>literal text</script>, rendered as plain text.', longDescription: Array.from({length: 8}, () => 'Reliable communication depends on clear boundaries, practical documentation, and thoughtful failure handling. This is plausible long-form project documentation.').join('\n\n'), visibility: 'published' },
    { id: 'same-name', slug: 'same-name', title: 'J', shortDescription: 'A second project with the same title and a distinct identifier.', visibility: 'published', coverImage: { src: tall, alt: 'Tall test cover', width: 200, height: 4000 } },
  ],
  skillCategories: [{ id: 'platform', title: 'Infrastructure, communication & developer experience', description: 'A category with a realistically long title.', visibility: 'published' }],
  skills: [
    { id: 's1', name: 'Internationalization & accessibility', description: 'Readable descriptions with mixed scripts: Tiếng Việt, 日本語, العربية.', categoryId: 'platform', visibility: 'published' },
    { id: 's2', name: 'customer-feedback-from-enterprise-onboarding', visibility: 'published' },
  ],
  research: [{ id: 'r1', title: 'Communication patterns for distributed, multilingual engineering teams', date: '2026-12-13', description: 'A long research title, missing publication metadata, and multiple related projects.', topics: ['Human-computer interaction', '通信システム'], relatedProjectIds: ['worst-long'], visibility: 'published' }],
  experience: [
    { id: 'e1', role: 'Senior Product Design Engineer, Platform Infrastructure', organization: 'Northwind Industries Holdings — Research & Development', startDate: '2021-01-01', endDate: null, location: 'Remote · Thành phố Hồ Chí Minh', visibility: 'published', responsibilities: [], achievements: [] },
    { id: 'e2', role: 'Developer', organization: 'Jo', endDate: '2020-12-31', visibility: 'published' },
  ],
  education: [{ id: 'ed1', institution: 'International Institute of Communication Systems & Applied Computing', program: 'Computer Science and Distributed Systems Engineering', endDate: null, visibility: 'published' }],
  socialLinks: [
    { id: 'email', platform: 'email', label: 'bartholomew.fitzgerald@northwind-industries-holdings.example.com', href: 'mailto:bartholomew.fitzgerald@northwind-industries-holdings.example.com', visibility: 'published' },
    { id: 'web', platform: 'website', label: 'Research, writing & technical documentation', href: 'https://example.com', target: 'new-tab', visibility: 'published' },
  ],
};

const empty: PortfolioContent = {
  profile: {}, projects: [], projectCategories: [], skills: [], skillCategories: [], research: [], experience: [], education: [], socialLinks: [],
};

export function contentForMode(mode: DataMode): PortfolioContent {
  if (mode === 'worst') return worst;
  if (mode === 'empty') return empty;
  if (mode === 'one') return { ...empty, profile: { name: 'Jo' }, projects: [worst.projects[1]] };
  if (mode === 'huge') return {
    ...empty,
    projects: Array.from({ length: 1000 }, (_, index) => ({
      id: `archive-${index}`, slug: `archive-${index}`, title: `Engineering notebook ${index + 1}`,
      shortDescription: 'An imported project archive entry used to check list rendering and navigation.', visibility: 'published',
    })),
  };
  return portfolioContent;
}
