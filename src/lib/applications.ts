import type { Job } from './jobs.ts';

/**
 * Rules for the "Finish applying" list. Everything here is a pure function, so
 * the behaviour can be tested without a browser.
 *
 * Main rule: Handshake cannot see an employer's site, so an application counts
 * as unfinished from the moment you leave until YOU say you applied.
 */

export interface Application {
  jobId: string;
  startedAt: string;
  status: 'unfinished' | 'applied';
  /** False while the "Did you apply?" question is still waiting for a reply. */
  answered: boolean;
  /** Checklist items the student has ticked. */
  done: string[];
  appliedAt?: string;
}

export type Applications = Record<string, Application>;

/** Leaving for the employer's site, for the first time or to carry on. Keeps any progress. */
export function leaveToApply(apps: Applications, jobId: string, now: Date): Applications {
  const existing = apps[jobId];
  if (existing?.status === 'applied') return apps;
  return {
    ...apps,
    [jobId]: {
      jobId,
      startedAt: existing?.startedAt ?? now.toISOString(),
      status: 'unfinished',
      answered: false,
      done: existing?.done ?? [],
    },
  };
}

export function answerNotYet(apps: Applications, jobId: string): Applications {
  const app = apps[jobId];
  return app ? { ...apps, [jobId]: { ...app, answered: true } } : apps;
}

export function markApplied(apps: Applications, jobId: string, now: Date): Applications {
  const app = apps[jobId];
  if (!app) return apps;
  return {
    ...apps,
    [jobId]: { ...app, status: 'applied', answered: true, appliedAt: now.toISOString() },
  };
}

export function toggleDone(apps: Applications, jobId: string, item: string): Applications {
  const app = apps[jobId];
  if (!app) return apps;
  const done = app.done.includes(item) ? app.done.filter((d) => d !== item) : [...app.done, item];
  return { ...apps, [jobId]: { ...app, done } };
}

export function remove(apps: Applications, jobId: string): Applications {
  const { [jobId]: _removed, ...rest } = apps;
  return rest;
}

/** Puts one application back exactly as it was. Used by Undo. */
export function restore(apps: Applications, snapshot: Application): Applications {
  return { ...apps, [snapshot.jobId]: snapshot };
}

export interface UnfinishedItem {
  job: Job;
  app: Application;
  closed: boolean;
}

/** Soonest deadline first, then jobs with no deadline, then ones that have closed. */
export function listUnfinished(apps: Applications, jobs: Job[]): UnfinishedItem[] {
  const rank = (job: Job) => {
    if (job.dueInDays === null) return 10_000;
    if (job.dueInDays < 0) return 20_000 - job.dueInDays;
    return job.dueInDays;
  };
  return jobs
    .filter((job) => apps[job.id]?.status === 'unfinished')
    .map((job) => ({
      job,
      app: apps[job.id],
      closed: job.dueInDays !== null && job.dueInDays < 0,
    }))
    .sort((a, b) => rank(a.job) - rank(b.job));
}

export interface DeadlineText {
  short: string;
  tone: 'urgent' | 'normal' | 'closed';
}

export function describeDeadline(dueInDays: number | null): DeadlineText {
  if (dueInDays === null) return { short: 'No deadline', tone: 'normal' };
  if (dueInDays < 0) return { short: 'Closed', tone: 'closed' };
  if (dueInDays === 0) return { short: 'Due today', tone: 'urgent' };
  if (dueInDays === 1) return { short: 'Due tomorrow', tone: 'urgent' };
  return { short: `${dueInDays} days left`, tone: dueInDays <= 2 ? 'urgent' : 'normal' };
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function dueDate(dueInDays: number, now: Date): Date {
  // Calendar arithmetic rather than adding 24h blocks, so clock changes can't shift the day.
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dueInDays);
}
