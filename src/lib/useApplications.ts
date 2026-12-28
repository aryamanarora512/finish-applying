import { useCallback, useEffect, useState } from 'react';
import type { Applications } from './applications.ts';
import { currentApplications, fetchApplications, onChangeElsewhere, resetSaved, save, type Scenario } from './api.ts';

export type LoadStatus = 'loading' | 'ready' | 'error';

export function useApplications() {
  const [scenario, setScenario] = useState<Scenario>('normal');
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [apps, setApps] = useState<Applications>({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let stale = false;
    setStatus('loading');
    fetchApplications(scenario).then(
      (loaded) => {
        if (stale) return;
        setApps(loaded);
        setStatus('ready');
      },
      () => !stale && setStatus('error'),
    );
    return () => {
      stale = true;
    };
  }, [scenario, attempt]);

  useEffect(() => onChangeElsewhere(setApps), []);

  /** Applies one of the pure rules in applications.ts, then saves. */
  const update = useCallback(
    (change: (apps: Applications) => Applications) => {
      // If the list hasn't loaded, change the stored copy so nothing is overwritten.
      const next = change(status === 'ready' ? apps : currentApplications());
      setApps(next);
      save(next);
    },
    [apps, status],
  );

  const retry = useCallback(() => {
    setScenario('normal');
    setAttempt((n) => n + 1);
  }, []);

  const reset = useCallback(() => {
    resetSaved();
    retry();
  }, [retry]);

  return { scenario, setScenario, status, apps, update, retry, reset };
}
