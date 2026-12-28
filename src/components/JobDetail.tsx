import { describeDeadline, dueDate, formatDate, type Application } from '../lib/applications.ts';
import type { Job } from '../lib/jobs.ts';
import { ArrowOutIcon, BackIcon, BookmarkIcon, CheckIcon, JobsIcon, PayIcon, PinIcon } from './Icons.tsx';
import { CompanyLogo } from './CompanyLogo.tsx';
import { EmployerLink } from './FinishApplying.tsx';

interface Props {
  job: Job;
  app?: Application;
  saved: boolean;
  onSave: () => void;
  onBack: () => void;
  onLeave: (jobId: string) => void;
  onApplied: (jobId: string) => void;
  onNotYet: (jobId: string) => void;
}

export function JobDetail({ job, app, saved, onSave, onBack, onLeave, onApplied, onNotYet }: Props) {
  const closed = describeDeadline(job.dueInDays).tone === 'closed';
  const applied = app?.status === 'applied';
  const unfinished = app?.status === 'unfinished';

  return (
    <article className="detail" aria-labelledby="job-title">
      <button className="back" onClick={onBack}><BackIcon />Jobs</button>
      <header className="detail-company"><CompanyLogo id={job.id} size={48} /><span>{job.company}</span></header>
      <h1 id="job-title">{job.title}</h1>
      <p className="muted">
        Posted {job.posted}
        {job.dueInDays !== null && <> · {closed ? 'Closed' : 'Apply by'} {formatDate(dueDate(job.dueInDays, new Date()))}</>}
      </p>

      <div className="detail-actions">
        {applied ? (
          <span className="applied"><CheckIcon />Applied {formatDate(new Date(app.appliedAt!))}</span>
        ) : closed ? (
          <span className="applied">No longer taking applications</span>
        ) : (
          <EmployerLink className="btn btn-primary" jobId={job.id} sameTab={unfinished} onLeave={onLeave}>
            {unfinished ? 'Finish applying' : 'Apply externally'}<ArrowOutIcon />
          </EmployerLink>
        )}
        <button className="btn btn-outline" aria-pressed={saved} onClick={onSave}><BookmarkIcon filled={saved} />{saved ? 'Saved' : 'Save'}</button>
      </div>

      {unfinished && !app.answered && (
        <div className="ask" role="group" aria-labelledby="ask-title">
          <strong id="ask-title">Did you apply to {job.company}?</strong>
          <p>We can’t see what happens on their site. If you’re not done, we’ll keep it in Finish applying.</p>
          <div>
            <button className="btn btn-primary btn-small" onClick={() => onApplied(job.id)}>Yes, I applied</button>
            <button className="btn btn-outline btn-small" onClick={() => onNotYet(job.id)}>Not yet</button>
          </div>
        </div>
      )}

      <h2>At a glance</h2>
      <ul className="glance">
        <li><PayIcon />{job.pay}</li>
        <li><PinIcon />{job.location}</li>
        <li><JobsIcon />{job.type} · {job.dates}</li>
      </ul>
      <h2>About the job</h2>
      <p>{job.about}</p>
      <h2>What you’ll do</h2>
      <ul className="bullets">{job.youWill.map((line) => <li key={line}>{line}</li>)}</ul>
      <h2>What the application asks for</h2>
      <ul className="bullets">{job.asksFor.map((line) => <li key={line}>{line}</li>)}</ul>
    </article>
  );
}
