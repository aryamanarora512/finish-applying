import { useState } from 'react';
import { findJob } from './lib/jobs.ts';
import { CompanyLogo } from './components/CompanyLogo.tsx';

/**
 * A made-up employer application page. It deliberately never touches the
 * prototype's saved data: the real Handshake can't see what a student does
 * here, so the prototype isn't allowed to either.
 */
export function EmployerSite({ jobId }: { jobId: string }) {
  const job = findJob(jobId);
  const [result, setResult] = useState<'submitted' | 'left' | null>(null);
  if (!job) return <main className="employer"><h1>Job not found</h1></main>;

  // A tab opened just for this page has no history. "Finish" loads it in the Handshake tab instead.
  const ownTab = window.history.length === 1;
  const backToHandshake = `#/jobs/${job.id}`;

  const leave = (how: 'submitted' | 'left') => {
    if (how === 'left' && !ownTab) {
      window.location.hash = backToHandshake;
      return;
    }
    setResult(how);
    if (how === 'left') window.close(); // some browsers refuse; the message below covers that
  };

  return (
    <main className="employer">
      <header><CompanyLogo id={job.id} size={36} />{job.company} Careers</header>
      <div className="employer-card">
        {result ? (
          <>
            <h1>{result === 'submitted' ? 'Application received' : 'Your draft is saved'}</h1>
            <p>
              {ownTab && 'Close this tab, or '}
              <a href={backToHandshake}>{ownTab ? 'go' : 'Go'} back to Handshake</a>. It can’t see what you did here, so it will ask.
            </p>
          </>
        ) : (
          <>
            <p className="employer-step">Step 2 of 3</p>
            <h1>{job.title}</h1>
            <p>This application asks for:</p>
            <ul>{job.asksFor.map((line) => <li key={line}>{line}</li>)}</ul>
            <div className="employer-actions">
              <button className="submit" onClick={() => leave('submitted')}>Submit application</button>
              <button onClick={() => leave('left')}>Leave for now</button>
            </div>
          </>
        )}
      </div>
      <p className="employer-label">Prototype with made-up data. This company isn’t real and nothing is sent.</p>
    </main>
  );
}
