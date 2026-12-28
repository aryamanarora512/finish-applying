import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JOBS } from './jobs.ts';
import {
  answerNotYet, describeDeadline, dueDate, leaveToApply, listUnfinished,
  markApplied, remove, restore, toggleDone,
} from './applications.ts';

const now = new Date('2027-01-10T12:00:00');
const ids = (apps: Parameters<typeof listUnfinished>[0]) => listUnfinished(apps, JOBS).map((i) => i.job.id);

test('leaving to apply puts the job on the list before any question is answered', () => {
  const apps = leaveToApply({}, 'fernway', now);
  assert.deepEqual(ids(apps), ['fernway']);
  assert.equal(apps.fernway.answered, false);
});

test('answering "Not yet" keeps the job instead of dropping it', () => {
  const apps = answerNotYet(leaveToApply({}, 'fernway', now), 'fernway');
  assert.deepEqual(ids(apps), ['fernway']);
  assert.equal(apps.fernway.answered, true);
});

test('going back to finish keeps progress and start date, and asks again', () => {
  let apps = leaveToApply({}, 'fernway', now);
  apps = answerNotYet(toggleDone(apps, 'fernway', 'Résumé'), 'fernway');
  apps = leaveToApply(apps, 'fernway', new Date('2027-01-12T12:00:00'));
  assert.deepEqual(apps.fernway.done, ['Résumé']);
  assert.equal(apps.fernway.startedAt, now.toISOString());
  assert.equal(apps.fernway.answered, false);
});

test('applied jobs leave the list and cannot be reopened by accident', () => {
  const apps = markApplied(leaveToApply({}, 'fernway', now), 'fernway', now);
  assert.deepEqual(ids(apps), []);
  assert.equal(leaveToApply(apps, 'fernway', now), apps);
});

test('undo restores the application exactly, after applied or removed', () => {
  const before = toggleDone(leaveToApply({}, 'fernway', now), 'fernway', 'Résumé');
  assert.deepEqual(restore(markApplied(before, 'fernway', now), before.fernway), before);
  assert.deepEqual(restore(remove(before, 'fernway'), before.fernway), before);
});

test('sorted by soonest deadline, then no deadline, then closed', () => {
  let apps = {};
  for (const id of ['openfield', 'paperkite', 'marigold', 'tidewell']) apps = leaveToApply(apps, id, now);
  assert.deepEqual(ids(apps), ['tidewell', 'marigold', 'paperkite', 'openfield']);
});

test('ticking an item twice unticks it', () => {
  let apps = leaveToApply({}, 'fernway', now);
  apps = toggleDone(toggleDone(apps, 'fernway', 'Résumé'), 'fernway', 'Résumé');
  assert.deepEqual(apps.fernway.done, []);
});

test('deadline wording', () => {
  assert.equal(describeDeadline(0).short, 'Due today');
  assert.equal(describeDeadline(1).short, 'Due tomorrow');
  assert.equal(describeDeadline(2).tone, 'urgent');
  assert.equal(describeDeadline(3).tone, 'normal');
  assert.equal(describeDeadline(-1).tone, 'closed');
  assert.equal(describeDeadline(null).short, 'No deadline');
});

test('due dates cross month and year ends', () => {
  assert.equal(dueDate(4, new Date(2026, 11, 29)).toDateString(), 'Sat Jan 02 2027');
});
