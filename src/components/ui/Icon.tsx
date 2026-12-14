type IconName = 'arrow-up-right' | 'arrow-right' | 'arrow-down' | 'chevron-down' | 'code' | 'layers' | 'network' | 'sun' | 'moon' | 'monitor' | 'github' | 'check' | 'search' | 'server' | 'database' | 'globe' | 'pause' | 'play';

const paths: Record<IconName, string> = {
  pause: 'M8 5v14M16 5v14',
  play: 'm8 4 12 8-12 8V4Z',
  'arrow-up-right': 'M7 17 17 7M7 7h10v10',
  'arrow-right': 'M4 12h16m-6-6 6 6-6 6',
  'arrow-down': 'M12 4v16m-6-6 6 6 6-6',
  'chevron-down': 'm6 9 6 6 6-6',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  layers: 'm12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  network: 'M9 3h6v5H9V3ZM2 16h6v5H2v-5Zm14 0h6v5h-6v-5ZM12 8v4M5 16v-4h14v4',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z',
  monitor: 'M3 3h18v13H3V3Zm9 13v5m-4 0h8',
  github: 'M9 19c-4 1-4-2-6-2m12 5v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6.2 0C6.3 2.3 5.3 2.6 5.3 2.6a4.3 4.3 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 8.6 18V22',
  check: 'm5 12 4 4L19 6',
  search: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm6 14 5 5',
  server: 'M3 3h18v7H3V3Zm0 11h18v7H3v-7ZM7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6',
  database: 'M21 6c0 2.2-4 4-9 4S3 8.2 3 6s4-4 9-4 9 1.8 9 4Zm0 0v12c0 2.2-4 4-9 4s-9-1.8-9-4V6m0 6c0 2.2 4 4 9 4s9-1.8 9-4',
  globe: 'M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0ZM3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18Z',
};

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
