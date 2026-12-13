'use client';
import { useEffect, useState } from 'react';
import Stepper from './Stepper';

const SORTS = [
  ['newest', 'Newest activity'],
  ['oldest', 'Oldest activity'],
  ['number', 'Episode number'],
  ['title', 'Title A-Z'],
  ['stuck', 'Longest stuck'],
];

const SORT_KEY = 'bharat-sort';
const SHORT = { blocked: 'Blocked', active: 'Progress', proposed: 'Proposed', posted: 'Posted' };

const COMPARE = {
  newest: (a, b) => b.latest.localeCompare(a.latest),
  oldest: (a, b) => a.latest.localeCompare(b.latest),
  number: (a, b) => a.number - b.number,
  title: (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }),
  stuck: (a, b) => b.stuckMs - a.stuckMs,
};

export default function View({ groups }) {
  const [bucket, setBucket] = useState('all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(SORT_KEY);
      if (stored && COMPARE[stored]) setSort(stored);
    } catch (error) {
      /* storage can be unavailable; the default order still applies */
    }
  }, []);

  const chooseSort = (next) => {
    setSort(next);
    try {
      window.localStorage.setItem(SORT_KEY, next);
    } catch (error) {
      /* the choice still applies for this page view */
    }
  };

  const shown = bucket === 'all' ? groups : groups.filter((group) => group.id === bucket);

  return (
    <>
      <div className="controls">
        <nav className="filters" aria-label="Timeline filter">
          <button type="button" aria-pressed={bucket === 'all'} onClick={() => setBucket('all')} aria-label="All episodes">All</button>
          {groups.map((group) => (
            <button key={group.id} type="button" aria-pressed={bucket === group.id} onClick={() => setBucket(group.id)} aria-label={`${group.label} episodes`}>{SHORT[group.id] || group.label}</button>
          ))}
        </nav>
        <label className="sort">
          <span className="sort-label">Sort</span>
          <select value={sort} onChange={(event) => chooseSort(event.target.value)} aria-label="Sort within each group">
            {SORTS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="groups">
        {shown.map((group) => (
          <section key={group.id} className="group" aria-label={`${group.label} episodes`}>
            <h2 className="group-head">{group.label}<span className="group-count">{group.rows.length}</span></h2>
            {[...group.rows].sort(COMPARE[sort]).map((row) => (
              <article key={row.slug} className="episode"><Stepper episode={row.episode} /></article>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
