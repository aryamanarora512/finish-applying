/** Every employer, person and job in this file is invented. */

export interface Job {
  id: string;
  company: string;
  title: string;
  pay: string;
  type: 'Internship' | 'Full-time';
  dates: string;
  location: string;
  posted: string;
  /** Days from today, so the demo never goes stale. null = no deadline listed. */
  dueInDays: number | null;
  /** What the employer's own form asks for. Seeds the "What's left" checklist. */
  asksFor: string[];
  about: string;
  youWill: string[];
}

export const JOBS: Job[] = [
  {
    id: 'fernway',
    company: 'Fernway Robotics',
    title: 'Software Engineer Intern',
    pay: '$46/hr',
    type: 'Internship',
    dates: 'Jun 7—Aug 27',
    location: 'Pittsburgh, PA',
    posted: '1wk ago',
    dueInDays: 9,
    asksFor: ['Résumé', 'Two short answers', 'Transcript'],
    about:
      'Fernway builds small robots that move supplies around hospitals. You would join the fleet team, which keeps 400 robots out of each other’s way.',
    youWill: [
      'Ship a feature that nurses use before the summer ends',
      'Pair with a mentor on routing code in TypeScript and Go',
      'Test your work on a real robot in our Pittsburgh lab',
    ],
  },
  {
    id: 'tidewell',
    company: 'Tidewell Health',
    title: 'Data Analyst Intern',
    pay: '$32/hr',
    type: 'Internship',
    dates: 'Jun 1—Aug 6',
    location: 'Raleigh, NC',
    posted: '3wk ago',
    dueInDays: 1,
    asksFor: ['Résumé', 'Cover letter', 'Work samples'],
    about:
      'Tidewell runs community clinics across the Southeast. The data team helps each clinic see where patients wait longest.',
    youWill: [
      'Build a weekly report that clinic managers read',
      'Clean appointment data in SQL and Python',
      'Present one finding to the operations team',
    ],
  },
  {
    id: 'marigold',
    company: 'Marigold Bank',
    title: 'Technology Summer Analyst',
    pay: '$40/hr',
    type: 'Internship',
    dates: 'May 24—Jul 30',
    location: 'Charlotte, NC + 2',
    posted: '2wk ago',
    dueInDays: 4,
    asksFor: ['Résumé', 'Online assessment'],
    about:
      'Marigold is a regional bank with a small product team. Summer analysts rotate through mobile, payments and security.',
    youWill: [
      'Work on two product teams over ten weeks',
      'Write and review production code',
      'Finish with a demo to the whole department',
    ],
  },
  {
    id: 'paperkite',
    company: 'Paperkite Studio',
    title: 'Product Design Intern / Front-End Intern',
    pay: '$30/hr',
    type: 'Internship',
    dates: 'Jun 1—Aug 13',
    location: 'Austin, TX',
    posted: '1mo ago',
    dueInDays: null,
    asksFor: ['Portfolio link', 'Résumé'],
    about:
      'Paperkite designs learning tools for museums. We hire one or two interns each summer and give them a full project.',
    youWill: [
      'Design and build one interactive exhibit page',
      'Run a short usability session with visitors',
      'Join weekly critiques',
    ],
  },
  {
    id: 'juniper',
    company: 'Juniper Transit Lab',
    title: 'Software Engineering Intern, Rider Tools',
    pay: '$38/hr',
    type: 'Internship',
    dates: 'Jun 14—Aug 20',
    location: 'Denver, CO',
    posted: '4d ago',
    dueInDays: 16,
    asksFor: ['Résumé', 'One short answer'],
    about:
      'Juniper makes arrival-time apps for city buses. Riders notice when we are wrong, so we care about accuracy and plain wording.',
    youWill: [
      'Improve arrival predictions for late-night routes',
      'Fix accessibility issues in the rider app',
      'Ride along with a transit operator for a day',
    ],
  },
  {
    id: 'openfield',
    company: 'Openfield Energy',
    title: 'Embedded Systems Intern',
    pay: '$36/hr',
    type: 'Internship',
    dates: 'May 17—Aug 6',
    location: 'Madison, WI',
    posted: '1mo ago',
    dueInDays: -1,
    asksFor: ['Résumé', 'Transcript'],
    about: 'Openfield builds battery controllers for farms that run on solar power.',
    youWill: [
      'Write firmware tests in C',
      'Help install a controller at a partner farm',
      'Document one subsystem from end to end',
    ],
  },
  {
    id: 'cobalt',
    company: 'Cobalt & Pine',
    title: 'Associate Software Engineer',
    pay: '$98K/yr',
    type: 'Full-time',
    dates: 'Starts Jul 12',
    location: 'Portland, OR',
    posted: '2d ago',
    dueInDays: 23,
    asksFor: ['Résumé', 'Cover letter', 'Two references'],
    about:
      'Cobalt & Pine sells furniture that customers can configure online. The configurator team is five people, and you would be the sixth.',
    youWill: [
      'Own a part of the configurator within three months',
      'Work with designers and the workshop',
      'Share a light on-call rotation',
    ],
  },
  {
    id: 'lumen',
    company: 'Lumen Harbor',
    title: 'Machine Learning Intern',
    pay: '$44/hr',
    type: 'Internship',
    dates: 'Jun 7—Aug 27',
    location: 'Boston, MA',
    posted: '6d ago',
    dueInDays: 12,
    asksFor: ['Résumé', 'Transcript', 'Project link'],
    about: 'Lumen Harbor predicts coastal flooding for small towns that cannot afford their own forecasters.',
    youWill: [
      'Evaluate models against ten years of tide data',
      'Turn one experiment into a dependable pipeline',
      'Write up results for a non-technical audience',
    ],
  },
];

export const findJob = (id: string | undefined) => JOBS.find((job) => job.id === id);
