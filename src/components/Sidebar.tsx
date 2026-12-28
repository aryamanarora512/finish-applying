import type { ReactNode } from 'react';
import { HandshakeMark } from './CompanyLogo.tsx';
import { EmployersIcon, EventsIcon, FeedIcon, HomeIcon, InboxIcon, JobsIcon, LadderIcon, PeopleIcon, RocketIcon } from './Icons.tsx';

const GROUPS: { label: string; icon: ReactNode; badge?: number; dot?: boolean; current?: boolean }[][] = [
  [
    { label: 'Home', icon: <HomeIcon /> },
    { label: 'Jobs', icon: <JobsIcon />, current: true },
  ],
  [
    { label: 'Inbox', icon: <InboxIcon />, badge: 3 },
    { label: 'Events', icon: <EventsIcon /> },
    { label: 'People', icon: <PeopleIcon /> },
    { label: 'Employers', icon: <EmployersIcon /> },
    { label: 'Feed', icon: <FeedIcon /> },
  ],
  [
    { label: 'AI Skills Studio', icon: <LadderIcon />, dot: true },
    { label: 'Showcase', icon: <RocketIcon /> },
  ],
];

export function Sidebar({ open, onOtherPage, children }: { open: boolean; onOtherPage: (page: string) => void; children?: ReactNode }) {
  return (
    <div className={`sidebar${open ? ' is-open' : ''}`} id="sidebar">
      <div className="sidebar-logo"><HandshakeMark /></div>
      <nav aria-label="Main">
        {GROUPS.map((group, i) => (
          <ul key={i}>
            {group.map(({ label, icon, badge, dot, current }) => (
              <li key={label}>
                <button aria-current={current ? 'page' : undefined} onClick={() => !current && onOtherPage(label)}>
                  {icon}{label}
                  {badge && <span className="badge">{badge}</span>}
                  {dot && <span className="dot"><span className="sr-only">New</span></span>}
                </button>
              </li>
            ))}
          </ul>
        ))}
      </nav>
      {children}
    </div>
  );
}
