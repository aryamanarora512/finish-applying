import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { describeDeadline, dueDate, formatDate, type UnfinishedItem } from '../lib/applications.ts';
import type { LoadStatus } from '../lib/useApplications.ts';
import { ArrowOutIcon, ChevronIcon } from './Icons.tsx';
import { CompanyLogo } from './CompanyLogo.tsx';

/** Keeps the section from pushing everything else out of the sidebar. */
const VISIBLE = 4;

export interface FinishApplyingActions {
  onFinish: (jobId: string) => void;
  onApplied: (jobId: string) => void;
  onRemove: (jobId: string) => void;
  onToggleDone: (jobId: string, item: string) => void;
  onView: (jobId: string) => void;
}

interface Props extends FinishApplyingActions {
  status: LoadStatus;
  items: UnfinishedItem[];
  expandedId: string | null;
  setExpandedId: (id: string | null) => void;
  onRetry: () => void;
}

export function FinishApplying({ status, items, expandedId, setExpandedId, onRetry, ...actions }: Props) {
  const [showAll, setShowAll] = useState(false);
  const expandedIndex = items.findIndex((i) => i.job.id === expandedId);
  // An open item is never hidden behind "Show more".
  const limit = showAll ? items.length : Math.max(VISIBLE, expandedIndex + 1);
  const hidden = items.length - limit;
  const stillOpen = items.filter((i) => !i.closed).length;

  return (
    <section className="finish" aria-labelledby="finish-heading" aria-busy={status === 'loading'}>
      <h2 id="finish-heading" tabIndex={-1}>
        Finish applying
        {status === 'ready' && stillOpen > 0 && <span className="count">{stillOpen}</span>}
      </h2>

      {status === 'loading' && (
        <div role="status">
          <span className="sr-only">Loading unfinished applications</span>
          {[0, 1, 2].map((n) => (
            <div className="skeleton" key={n} aria-hidden="true"><i /><span><b /><b /></span></div>
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="finish-note" role="alert">
          <p>We couldn’t load your unfinished applications.</p>
          <button className="btn btn-outline btn-small" onClick={onRetry}>Try again</button>
        </div>
      )}

      {status === 'ready' && items.length === 0 && (
        <p className="finish-note">Nothing waiting. Jobs you start on an employer’s site stay here until you’ve applied.</p>
      )}

      {status === 'ready' && items.length > 0 && (
        <ul>
          {items.slice(0, limit).map((item) => (
            <Item
              key={item.job.id}
              item={item}
              expanded={item.job.id === expandedId}
              onExpand={() => setExpandedId(item.job.id === expandedId ? null : item.job.id)}
              {...actions}
            />
          ))}
        </ul>
      )}

      {status === 'ready' && items.length > VISIBLE && (hidden > 0 || showAll) && (
        <button className="link-btn show-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show fewer' : `Show ${hidden} more`}
        </button>
      )}
    </section>
  );
}

interface ItemProps extends FinishApplyingActions {
  item: UnfinishedItem;
  expanded: boolean;
  onExpand: () => void;
}

function Item({ item, expanded, onExpand, onFinish, onApplied, onRemove, onToggleDone, onView }: ItemProps) {
  const { job, app, closed } = item;
  const deadline = describeDeadline(job.dueInDays);
  const detailsId = `finish-${job.id}`;
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (expanded) ref.current?.scrollIntoView({ block: 'nearest' });
  }, [expanded]);

  // Clicking anywhere that isn't a control expands or collapses the listing.
  // Keyboard users have the Expand button, so this is only an extra for the mouse and touch.
  const onSpaceClick = (event: MouseEvent) => {
    if (!(event.target as Element).closest('button, a, label')) onExpand();
  };

  return (
    <li ref={ref} className={`item${expanded ? ' is-open' : ''}${closed ? ' is-closed' : ''}`} onClick={onSpaceClick}>
      <div className="item-row">
        <div className="item-main">
          <button className="item-logo" aria-label={`View job at ${job.company}`} title="View job" onClick={() => onView(job.id)}>
            <CompanyLogo id={job.id} size={28} />
          </button>
          <span className="item-text">
            <span className="item-company">{job.company}</span>
            <span className="item-title">{job.title}</span>
            <span className={`item-due tone-${deadline.tone}`}>{deadline.short}</span>
          </span>
        </div>
        {!closed && (
          <EmployerLink jobId={job.id} className="item-finish" sameTab onLeave={onFinish} label={`Finish applying to ${job.company}`}>
            Finish<ArrowOutIcon size={11} />
          </EmployerLink>
        )}
        {/* One button in both states, so keyboard focus stays put when it's pressed. */}
        <button
          className="item-toggle"
          aria-expanded={expanded}
          aria-controls={detailsId}
          aria-label={`${expanded ? 'Collapse' : 'Expand'} ${job.company}`}
          onClick={onExpand}
        >
          {!expanded && <span>Expand</span>}
          <ChevronIcon size={14} />
        </button>
      </div>

      {expanded && (
        <div className="item-details" id={detailsId}>
          <p className="item-dates">
            {job.dueInDays === null
              ? 'No deadline listed'
              : `${closed ? 'Closed' : 'Due'} ${formatDate(dueDate(job.dueInDays, new Date()))}`}
          </p>
          {closed ? (
            <p className="item-closed-note">This job stopped taking applications.</p>
          ) : (
            <fieldset>
              <legend>What’s left</legend>
              {job.asksFor.map((thing) => (
                <label key={thing}>
                  <input type="checkbox" checked={app.done.includes(thing)} onChange={() => onToggleDone(job.id, thing)} />
                  <span>{thing}</span>
                </label>
              ))}
            </fieldset>
          )}
          <button className="btn btn-outline btn-small" onClick={() => onApplied(job.id)}>I’ve applied</button>
          <button className="link-btn item-remove" onClick={() => onRemove(job.id)} aria-label={`Remove ${job.company}`}>Remove</button>
        </div>
      )}
    </li>
  );
}

/**
 * A real link to the employer's site, so middle-click and copy-link behave normally.
 * Starting an application opens a new tab, as Handshake does today. Finishing one stays in this tab.
 */
export function EmployerLink({ jobId, className, label, sameTab = false, onLeave, children }: {
  jobId: string;
  className: string;
  label?: string;
  sameTab?: boolean;
  onLeave: (jobId: string) => void;
  children: ReactNode;
}) {
  const leave = () => {
    if (!sameTab) {
      // Wait for the browser to follow the link. Updating now would turn this into a
      // same-tab "Finish applying" link mid-click, and the new tab would never open.
      setTimeout(() => onLeave(jobId));
      return;
    }
    onLeave(jobId);
    // Makes the browser's Back button return to this job, where the question is waiting.
    window.history.replaceState(null, '', `#/jobs/${jobId}`);
  };
  return (
    <a className={className} href={`#/employer/${jobId}`} target={sameTab ? undefined : '_blank'} rel="noopener" aria-label={label} onClick={leave}>
      {children}
    </a>
  );
}
