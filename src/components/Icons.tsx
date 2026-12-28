import type { ReactNode } from 'react';

const Icon = ({ children, size = 18 }: { children: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

export const HomeIcon = () => <Icon><path d="M2.500 7.500 9 2.500l6.500 5V15a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z" /><path d="M7 15.500v-5h4v5" /></Icon>;
export const JobsIcon = () => <Icon><rect x="2" y="5.500" width="14" height="10" rx="1.500" /><path d="M6.500 5.500V3.500a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M2 10h14" /></Icon>;
export const InboxIcon = () => <Icon><path d="M1.700 7.300 9 1.800l7.300 5.500v8.200a.8.800 0 0 1-.8.800h-13a.8.800 0 0 1-.8-.800z" /><path d="m4.800 8.800 4.200 2.500 4.200-2.500" /></Icon>;
export const EventsIcon = () => <Icon><rect x="1.700" y="2.500" width="14.600" height="13.800" rx="2.500" /><path d="M5 6.300h8M5.800 1.700v1.500M12.200 1.700v1.500" /></Icon>;
export const PeopleIcon = () => <Icon><circle cx="6.500" cy="5" r="3" /><path d="M10.500 2.300A3 3 0 1 1 10.500 7.700M1.200 16a5.300 5.300 0 0 1 10.600 0M11.500 10.700A5 5 0 0 1 16.800 16" /></Icon>;
export const EmployersIcon = () => <Icon><rect x="3.500" y="4" width="11" height="12.800" rx=".8" /><path d="M7 4V3a2 2 0 0 1 4 0v1M6.300 14a2.700 2.700 0 0 1 5.400 0" /><circle cx="9" cy="8.700" r="1.500" /></Icon>;
export const FeedIcon = () => <Icon><rect x="2.700" y="4.500" width="12.600" height="9" rx=".8" /><path d="M2.500 1.700h13M2.500 16.300h13" /></Icon>;
export const LadderIcon = () => <Icon><path d="M7.300 1 2.500 17M15.800 1 11 17M6.300 4.500h8.300M5 9h8.300M3.600 13.300H12" /></Icon>;
export const RocketIcon = () => <Icon><path d="M7 9.500C9 5 12 1.800 16.500 1.500 16.500 6 13 9 8.500 11z" /><circle cx="12.600" cy="5.400" r=".6" fill="currentColor" /><path d="M7.500 7.200 4.500 6.500 1.500 9l4 1M10.800 10.500l.7 3L9 16.500l-1-4M4.500 11.500C2.500 12 2 14 1.800 16.200 4 16 6 15.500 6.500 13.500" /></Icon>;
export const SearchIcon = () => <Icon><circle cx="8" cy="8" r="5.500" /><path d="m12.200 12.200 4 4" /></Icon>;
export const BellIcon = () => <Icon size={20}><path d="M9 2a5 5 0 0 0-5 5v3.500L2.500 13.500h13L14 10.500V7a5 5 0 0 0-5-5zM7 15.700h4" /></Icon>;
export const ArrowOutIcon = ({ size = 14 }: { size?: number }) => <Icon size={size}><path d="M5 13 13.500 4.500M6.500 4.500h7v7" /></Icon>;
export const ChevronIcon = ({ size = 14 }: { size?: number }) => <Icon size={size}><path d="m4 6.500 5 5 5-5" /></Icon>;
export const BackIcon = () => <Icon><path d="M11 3.500 5.500 9l5.500 5.500" /></Icon>;
export const BookmarkIcon = ({ filled }: { filled: boolean }) => <Icon size={16}><path d="M4 2h10v14l-5-3.500L4 16z" fill={filled ? 'currentColor' : 'none'} /></Icon>;
export const CheckIcon = () => <Icon size={16}><path d="m3.500 9.500 3.500 3.500 7.500-8" /></Icon>;
export const MenuIcon = () => <Icon size={22}><path d="M2.500 5h13M2.500 9h13M2.500 13h13" /></Icon>;
export const PayIcon = () => <Icon><rect x="1.700" y="4" width="14.600" height="10" rx="1.200" /><circle cx="9" cy="9" r="2" /></Icon>;
export const PinIcon = () => <Icon><path d="M9 16.500S3.500 11.500 3.500 7.200a5.500 5.500 0 0 1 11 0C14.500 11.500 9 16.500 9 16.500z" /><circle cx="9" cy="7.200" r="1.800" /></Icon>;
