import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import * as rules from './lib/applications.ts';
import { JOBS, findJob, type Job } from './lib/jobs.ts';
import { useApplications } from './lib/useApplications.ts';
import { CompanyLogo, HandshakeMark } from './components/CompanyLogo.tsx';
import { FinishApplying } from './components/FinishApplying.tsx';
import { BellIcon, MenuIcon, SearchIcon } from './components/Icons.tsx';
import { JobDetail } from './components/JobDetail.tsx';
import { PrototypeLabel } from './components/PrototypeLabel.tsx';
import { Sidebar } from './components/Sidebar.tsx';

const phoneQuery = window.matchMedia('(max-width: 859px)');
const usePhone = () =>
  useSyncExternalStore(
    (notify) => {
      phoneQuery.addEventListener('change', notify);
      return () => phoneQuery.removeEventListener('change', notify);
    },
    () => phoneQuery.matches,
  );

interface Toast {
  message: string;
  undo?: () => void;
}

type Sort = 'relevant' | 'deadline';

export function JobsPage({ startOn }: { startOn?: string }) {
  const { scenario, setScenario, status, apps, update, retry, reset } = useApplications();
  const phone = usePhone();
  const [selectedId, setSelectedId] = useState((findJob(startOn) ?? JOBS[0]).id);
  const [detailOpen, setDetailOpen] = useState(Boolean(findJob(startOn))); // phones show the list or the job, not both
  const [expandedId, setExpandedId] = useState<string | null>(startOn ?? null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [type, setType] = useState<Job['type'] | null>(null);
  const [sort, setSort] = useState<Sort>('relevant');
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 8000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Undo can run after later changes, so it needs the newest update function, not an old one.
  const latestUpdate = useRef(update);
  latestUpdate.current = update;

  const view = useCallback((jobId: string) => {
    setSelectedId(jobId);
    setDetailOpen(true);
    window.scrollTo(0, 0);
  }, []);

  const leave = (jobId: string) => {
    update((a) => rules.leaveToApply(a, jobId, new Date()));
    if (!phone) setSelectedId(jobId); // so the question is on screen when they come back
    setExpandedId(jobId);
  };

  const finishWith = (jobId: string, message: string, change: (a: rules.Applications) => rules.Applications) => {
    const snapshot = apps[jobId];
    update(change);
    setExpandedId(null);
    // The button that was pressed is about to disappear, so give keyboard focus a home.
    document.getElementById('finish-heading')?.focus({ preventScroll: true });
    setToast({ message, undo: () => latestUpdate.current((a) => rules.restore(a, snapshot)) });
  };
  const applied = (jobId: string) =>
    finishWith(jobId, `Marked ${findJob(jobId)!.company} as applied`, (a) => rules.markApplied(a, jobId, new Date()));
  const removeItem = (jobId: string) =>
    finishWith(jobId, `Removed ${findJob(jobId)!.company}`, (a) => rules.remove(a, jobId));

  const notYet = (jobId: string) => {
    update((a) => rules.answerNotYet(a, jobId));
    setExpandedId(jobId);
    setToast({ message: 'Kept in Finish applying' });
  };

  const jobs = useMemo(() => {
    const words = query.trim().toLowerCase();
    const found = JOBS.filter(
      (j) => (!type || j.type === type) && `${j.company} ${j.title} ${j.location}`.toLowerCase().includes(words),
    );
    if (sort === 'relevant') return found;
    const rank = (j: Job) => (j.dueInDays === null ? 1000 : j.dueInDays < 0 ? 2000 : j.dueInDays);
    return [...found].sort((a, b) => rank(a) - rank(b));
  }, [query, type, sort]);

  const finishApplying = (
    <FinishApplying
      status={status}
      items={rules.listUnfinished(apps, JOBS)}
      expandedId={expandedId}
      setExpandedId={setExpandedId}
      onRetry={retry}
      onFinish={leave}
      onApplied={applied}
      onRemove={removeItem}
      onView={view}
      onToggleDone={(jobId, item) => update((a) => rules.toggleDone(a, jobId, item))}
    />
  );

  return (
    <div className={`app${detailOpen ? ' show-detail' : ''}`}>
      <Sidebar
        open={menuOpen}
        onOtherPage={(page) => {
          setMenuOpen(false);
          setToast({ message: `${page} isn’t part of this prototype` });
        }}
      >
        {!phone && finishApplying}
      </Sidebar>
      {menuOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <div className="page">
        <header className="topbar">
          <button className="menu-btn" aria-label="Menu" aria-expanded={menuOpen} aria-controls="sidebar" onClick={() => setMenuOpen(true)}><MenuIcon /></button>
          <span className="topbar-logo"><HandshakeMark size={28} /></span>
          <label className="search">
            <SearchIcon />
            <span className="sr-only">Search jobs</span>
            <input type="search" placeholder="Search jobs" value={query} onChange={(e) => { setQuery(e.target.value); setDetailOpen(false); }} />
          </label>
          <PrototypeLabel
            scenario={scenario}
            onScenario={(s) => { setExpandedId(null); setScenario(s); }}
            onReset={() => { setExpandedId(null); setToast(null); reset(); }}
          />
          <button className="bell" aria-label="Notifications" onClick={() => setToast({ message: 'Notifications aren’t part of this prototype' })}><BellIcon /></button>
          <span className="avatar" role="img" aria-label="Maya Okafor, made-up student">MO</span>
        </header>

        <main className="columns">
          <section className="list" aria-label="Jobs">
            {phone && finishApplying}
            <div className="filters" role="group" aria-label="Filter by type">
              {(['Internship', 'Full-time'] as const).map((t) => (
                <button key={t} aria-pressed={type === t} onClick={() => setType(type === t ? null : t)}>{t}</button>
              ))}
            </div>
            <div className="list-head">
              <span>{jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} found</span>
              <label>Sort by
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                  <option value="relevant">Most relevant</option>
                  <option value="deadline">Deadline</option>
                </select>
              </label>
            </div>
            {jobs.length === 0 && <p className="no-jobs">No jobs match. Try a different search or filter.</p>}
            <ul className="cards">
              {jobs.map((job) => (
                <li key={job.id}>
                  <button className="card" aria-current={job.id === selectedId ? 'true' : undefined} onClick={() => view(job.id)}>
                    <CompanyLogo id={job.id} size={40} />
                    <span>
                      <span className="card-company">{job.company}</span>
                      <span className="card-title">{job.title}</span>
                      <span className="card-meta">{job.pay} · {job.type} · {job.dates}</span>
                      <span className="card-foot">
                        {job.location} • {job.posted}
                        {apps[job.id]?.status === 'applied' && <em>Applied</em>}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <JobDetail
            key={selectedId}
            job={findJob(selectedId)!}
            app={apps[selectedId]}
            saved={savedIds.includes(selectedId)}
            onSave={() => setSavedIds((ids) => (ids.includes(selectedId) ? ids.filter((i) => i !== selectedId) : [...ids, selectedId]))}
            onBack={() => setDetailOpen(false)}
            onLeave={leave}
            onApplied={applied}
            onNotYet={notYet}
          />
        </main>
      </div>

      <div className="toast-region" role="status">
        {toast && (
          <div className="toast">
            {toast.message}
            {toast.undo && <button onClick={() => { toast.undo!(); setToast(null); }}>Undo</button>}
          </div>
        )}
      </div>
    </div>
  );
}
