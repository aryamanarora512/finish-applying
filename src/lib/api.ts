import type { Application, Applications } from './applications.ts';

/**
 * Stand-in for Handshake's backend. Data lives in this browser's localStorage,
 * and the short delay is there so the loading state is real.
 */

const KEY = 'finish-applying/v1';

export type Scenario = 'normal' | 'loading' | 'empty' | 'error';

function seed(): Applications {
  const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();
  const started = (jobId: string, ago: number, done: string[]): Application => ({
    jobId, startedAt: daysAgo(ago), status: 'unfinished', answered: true, done,
  });
  return {
    tidewell: started('tidewell', 5, ['Résumé']),
    marigold: started('marigold', 2, ['Résumé']),
    paperkite: started('paperkite', 8, []),
    openfield: started('openfield', 11, ['Résumé']),
  };
}

export function readSaved(): Applications | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Applications) : null;
  } catch {
    return null; // storage blocked or corrupted: fall back to the sample data
  }
}

/** What a working backend would return right now. */
export const currentApplications = () => readSaved() ?? seed();

export function save(apps: Applications): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(apps));
  } catch {
    // Storage is blocked. The prototype still works until the tab closes.
  }
}

export async function fetchApplications(scenario: Scenario): Promise<Applications> {
  if (scenario === 'loading') return new Promise(() => {}); // held open so the state can be reviewed
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (scenario === 'error') throw new Error('Simulated outage');
  if (scenario === 'empty') return {};
  return currentApplications();
}

export const resetSaved = () => save(seed());

/** Keeps two open tabs of the prototype in step. */
export function onChangeElsewhere(callback: (apps: Applications) => void): () => void {
  const listener = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    const apps = readSaved();
    if (apps) callback(apps);
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}
