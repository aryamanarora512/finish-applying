import { useState } from 'react';
import type { Scenario } from '../lib/api.ts';

const SCENARIOS: { id: Scenario; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'empty', label: 'Empty' },
  { id: 'loading', label: 'Loading' },
  { id: 'error', label: 'Error' },
];

/** The "made-up data" label. It also lets reviewers reach states that are otherwise hard to trigger. */
export function PrototypeLabel({ scenario, onScenario, onReset }: { scenario: Scenario; onScenario: (s: Scenario) => void; onReset: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="proto" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button className="proto-label" aria-expanded={open} aria-controls="proto-menu" onClick={() => setOpen(!open)}>
        Prototype with made-up data
      </button>
      {open && (
        <div className="proto-menu" id="proto-menu">
          <p>A student prototype, not the real Handshake. Preview the list when it’s:</p>
          <div role="group" aria-label="Preview state">
            {SCENARIOS.map(({ id, label }) => (
              <button key={id} aria-pressed={scenario === id} onClick={() => onScenario(id)}>{label}</button>
            ))}
          </div>
          <button className="proto-reset" onClick={onReset}>Start the demo over</button>
        </div>
      )}
    </div>
  );
}
