import type { Job } from '$lib/types';

const UAA = 'University of Alaska Anchorage';
const ENGINEERING =
  'https://www.uaa.alaska.edu/academics/college-of-engineering/';
const FLYNTLOK = 'https://www.flyntlok.com';

// Newest first. The headline, picture and `fact` always show; `summary` and
// `points` show when a job is expanded.
export const experience: Job[] = [
  {
    role: 'Student Assistant II, Dean’s Office',
    headline: 'Student Assistant II',
    org: UAA,
    short: 'UAA',
    team: 'College of Engineering',
    href: ENGINEERING,
    logo: 'uaa.svg',
    img: 'uaa-engineering-building',
    imgAlt: 'The Engineering and Industry Building at UAA',
    imgPosition: '50% 60%',
    dates: 'Jan 2026 – Present',
    tab: '2026 – now',
    fact: 'Cut a 3-hour task to 5 minutes',
    summary:
      'I run technical projects and operations for the College of Engineering, and build tools that automate repetitive office work.',
    points: [
      'Built a certificate automation system that cut a 3-hour manual batch to about 5 minutes.',
      'Set up a backup system for the College of Engineering website.',
      'Restored the Augmented Reality Sandbox, and look after its software, documentation and equipment.',
      'Run college events, student tours and Professional Development Seminars.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    org: 'Flyntlok',
    short: 'Flyntlok',
    href: FLYNTLOK,
    logo: 'flyntlok.svg',
    img: 'flyntlok-tractor',
    imgAlt: 'A tractor and a trailer at harvest time',
    imgPosition: '30% 60%',
    dates: 'Jun 2026 – Aug 2026',
    tab: 'Summer 2026',
    fact: 'Built product analytics',
    summary:
      'I built the system that shows how people use the product, along with the internal tools around it.',
    points: [
      'Designed and built product telemetry and analytics on PostHog.',
      'Built controls for what gets collected per user, location and tenant, which keeps volume and cost in check.',
      'Made internal tools to review instrumented UI elements and to build usage and adoption dashboards.',
      'Developed AI-assisted tools that speed up instrumenting new features and events.',
    ],
  },
  {
    role: 'Software Developer',
    org: 'Flyntlok',
    short: 'Flyntlok',
    href: FLYNTLOK,
    logo: 'flyntlok.svg',
    img: 'flyntlok-telehandler',
    imgAlt: 'A Bobcat telehandler loading a truck',
    imgPosition: '50% 60%',
    dates: 'Apr 2023 – Dec 2025',
    tab: '2023 – 2025',
    fact: 'Built sales, rentals, inventory, receiving, service and finance',
    summary:
      'I worked full stack on a multi-tenant platform that equipment dealers run their business on.',
    points: [
      'Built features across sales, rentals, inventory, item receiving, service, purchasing and finance.',
      'Led Sales Project, a large module that carries a deal through quoting, purchasing, approvals and sales.',
      'React and TypeScript front ends, API layers, and SQL-heavy backend logic.',
      'State management for data-heavy screens, so every part of the page agrees after a change.',
      'Data modeling and query optimization for high-volume operational data.',
    ],
  },
  {
    role: 'eLearning Technology Student Technician',
    headline: 'eLearning Technician',
    org: UAA,
    short: 'UAA',
    team: 'College of Engineering',
    href: ENGINEERING,
    logo: 'uaa.svg',
    img: 'uaa-computation-building',
    imgAlt: 'A College of Engineering building at UAA with mountains behind it',
    imgPosition: '40% 40%',
    dates: 'Aug 2021 – Dec 2022',
    tab: '2021 – 2022',
    fact: 'Kept the eLearning classrooms running',
    summary:
      'I supported the eLearning classrooms in the College of Engineering and the people using them.',
    points: [
      'Supported students, faculty and staff with classroom audio and video, recordings and troubleshooting.',
      'Helped maintain workstations and the website.',
    ],
  },
  {
    role: 'Student Assistant C',
    org: UAA,
    short: 'UAA',
    href: 'https://www.uaa.alaska.edu',
    logo: 'uaa.svg',
    img: 'uaa-student-lounge',
    imgAlt: 'A bright student lounge at UAA',
    imgPosition: '40% 60%',
    dates: 'May 2022 – Aug 2022',
    tab: 'Summer 2022',
    fact: 'Helped run the classroom',
    summary:
      'I supported lead teachers in the classroom and helped students with their assignments.',
    points: [
      'Carried out lead teachers’ lesson plans and kept daily classroom schedules.',
      'Helped students with assignments, and kept parents, staff and faculty updated on progress.',
    ],
  },
];

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

/** "Apr 2023 – Dec 2025" → "2 yr 9 mo", counting both end months */
export function duration(dates: string, now = new Date()) {
  const toMonths = (s: string) => {
    if (/present/i.test(s)) return now.getFullYear() * 12 + now.getMonth();
    const [month, year] = s.trim().split(' ');
    return Number(year) * 12 + MONTHS.indexOf(month.slice(0, 3));
  };
  const [from, to] = dates.split('–').map(toMonths);
  const total = to - from + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && `${years} yr`, months && `${months} mo`]
    .filter(Boolean)
    .join(' ');
}
