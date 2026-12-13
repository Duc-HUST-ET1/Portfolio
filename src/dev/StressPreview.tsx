import { useEffect, useState } from 'react';
import { PortfolioApp } from '../app/App';
import { contentForMode, dataModes, readDataMode, type DataMode } from './fixtures';
import '../styles/stress.css';

const labels: Record<DataMode, string> = { demo: 'Demo data', worst: 'Worst case', empty: 'Empty', one: 'One', huge: '1,000 rows' };

export default function StressPreview() {
  const [mode, setMode] = useState(readDataMode);
  useEffect(() => {
    const sync = () => setMode(readDataMode());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  function selectMode(next: DataMode) {
    const url = new URL(window.location.href);
    if (next === 'demo') url.searchParams.delete('data');
    else url.searchParams.set('data', next);
    window.history.pushState(null, '', url);
    setMode(next);
  }
  return <div className="stress-preview" data-mode={mode}>
    <PortfolioApp key={mode} content={contentForMode(mode)} />
    <fieldset className="stress-controls">
      <legend className="visually-hidden">Development test data</legend>
      <span className="stress-label" aria-hidden="true">DEV</span>
      {dataModes.map(value => <label key={value}>
        <input type="radio" name="test-data" value={value} checked={mode === value} onChange={() => selectMode(value)} />
        <span>{labels[value]}</span>
      </label>)}
    </fieldset>
  </div>;
}
