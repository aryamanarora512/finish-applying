import { StrictMode, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/instrument-sans';
import './styles.css';
import { JobsPage } from './JobsPage.tsx';
import { EmployerSite } from './EmployerSite.tsx';

// Two "sites" share one build, picked by the address:
//   #/employer/<job id>  the made-up employer page that "Apply externally" opens
//   #/jobs/<job id>      Handshake, with that job selected
// This listens for changes because some in-app browsers ignore target="_blank"
// and load the employer page in the same tab.
const onHashChange = (notify: () => void) => {
  window.addEventListener('hashchange', notify);
  return () => window.removeEventListener('hashchange', notify);
};

function App() {
  const hash = useSyncExternalStore(onHashChange, () => window.location.hash);
  const [, site, jobId] = hash.match(/^#\/(employer|jobs)\/([\w-]+)$/) ?? [];
  return site === 'employer' ? <EmployerSite jobId={jobId} /> : <JobsPage startOn={jobId} />;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
