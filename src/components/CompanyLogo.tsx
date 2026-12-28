import type { ReactNode } from 'react';

/** Marks drawn for made-up companies, so no real logos are used. */
const MARKS: Record<string, { bg: string; mark: ReactNode }> = {
  fernway: { bg: '#e7f3ea', mark: <g fill="none" stroke="#1d6b43" strokeWidth="3" strokeLinecap="round"><path d="M20 32V9M20 17c-5 0-8-2-9-6M20 17c5 0 8-2 9-6M20 26c-5 0-8-2-9-6M20 26c5 0 8-2 9-6" /></g> },
  tidewell: { bg: '#0f6d8c', mark: <g fill="none" stroke="#fff" strokeWidth="3.200" strokeLinecap="round"><path d="M8 16c4-4 8-4 12 0s8 4 12 0M8 25c4-4 8-4 12 0s8 4 12 0" /></g> },
  marigold: { bg: '#fff4dc', mark: <g fill="#e2860b">{[0, 45, 90, 135].map((r) => <ellipse key={r} cx="20" cy="20" rx="4" ry="13" transform={`rotate(${r} 20 20)`} />)}<circle cx="20" cy="20" r="4.500" fill="#7a3c00" /></g> },
  paperkite: { bg: '#f0ecff', mark: <><path d="M20 6 31 18 20 34 9 18z" fill="#6a4be0" /><path d="M20 6v28M9 18h22" stroke="#f0ecff" strokeWidth="2" /></> },
  juniper: { bg: '#e6eefc', mark: <g fill="none" stroke="#2a55b8" strokeWidth="3" strokeLinecap="round"><path d="M10 30c0-12 20-8 20-20" /><circle cx="10" cy="30" r="2.500" fill="#2a55b8" /><circle cx="30" cy="10" r="2.500" fill="#2a55b8" /></g> },
  openfield: { bg: '#20352c', mark: <><circle cx="20" cy="16" r="6.500" fill="#f5cf4c" /><path d="M6 27h28M10 32h20" stroke="#9fd3a8" strokeWidth="3" strokeLinecap="round" /></> },
  cobalt: { bg: '#f7f2ea', mark: <><path d="M9 9h10v22H9z" fill="#2146b8" /><path d="M29 9 36 31H22z" fill="#2c6249" /></> },
  lumen: { bg: '#121a33', mark: <><path d="M17 14h6l2 18H15z" fill="#fff" /><path d="M20 10 34 5v10zM20 10 6 5v10z" fill="#ffd45e" /></> },
};

export function CompanyLogo({ id, size }: { id: string; size: number }) {
  const { bg, mark } = MARKS[id];
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 40 40" style={{ background: bg }} aria-hidden="true">
      {mark}
    </svg>
  );
}

export const HandshakeMark = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="Handshake">
    <rect width="40" height="40" rx="8" fill="#dbfa6e" />
    <path d="M15.600 8h5l-1.700 9.200 3.600-1.400L24 8h5l-4.500 24h-5l1.900-10.200-3.600 1.400L16.200 32h-5z" fill="#06181b" />
  </svg>
);
