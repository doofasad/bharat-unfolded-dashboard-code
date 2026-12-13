import status from '../public/status.json';
import View from './view';
import ThemeToggle from './theme-toggle';

const GROUPS = [
  ['blocked', 'Blocked'],
  ['active', 'In progress'],
  ['proposed', 'Proposed'],
  ['posted', 'Posted'],
];

const BEYOND_PROPOSED = ['written', 'reviewed', 'voiced', 'built'];
const STAGE_ORDER = ['proposed', 'written', 'reviewed', 'voiced', 'built', 'posted'];

function bucket(row) {
  if (row.status === 'blocked') return 'blocked';
  if (row.status === 'posted') return 'posted';
  const stages = row.stages || {};
  return BEYOND_PROPOSED.some((key) => stages[key]) ? 'active' : 'proposed';
}

function latestActivity(row) {
  const times = Object.values(row.stages || {}).filter(Boolean);
  return times.length ? times.sort()[times.length - 1] : '';
}

function startedCurrentStage(row) {
  const stages = row.stages || {};
  const done = STAGE_ORDER.filter((key) => stages[key]);
  if (row.status === 'posted') return stages.posted || latestActivity(row);
  if (row.status === 'blocked') {
    if (row.blocked_stage && stages[row.blocked_stage]) return stages[row.blocked_stage];
    return latestActivity(row);
  }
  const next = STAGE_ORDER.find((key) => !stages[key]);
  const lastDone = done.filter((key) => key !== 'posted').pop();
  return (next && stages[next]) || (lastDone && stages[lastDone]) || stages.proposed || '';
}

const builtAt = Date.parse(new Date().toISOString());

function episodeNumber(slug) {
  const match = /^(\d+)-/.exec(slug || '');
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

function toRow(row) {
  const started = startedCurrentStage(row);
  const startedMs = started ? Date.parse(started) : NaN;
  return {
    slug: row.slug,
    title: row.title || row.slug,
    number: episodeNumber(row.slug),
    latest: latestActivity(row),
    stuckMs: Number.isNaN(startedMs) ? 0 : Math.max(0, builtAt - startedMs),
    episode: row,
  };
}

const allGroups = GROUPS.map(([id, label]) => ({
  id,
  label,
  rows: status.episodes.filter((row) => bucket(row) === id).map(toRow),
}));

const groups = allGroups.filter((group) => group.rows.length > 0);

export default function Page() {
  return (
    <main>
      <header>
        <div className="page-tools">
          <p className="eyebrow"><span /> FUNDA MENTALITY</p>
          <ThemeToggle />
        </div>
        <h1>Bharat Unfolded</h1>
        <p className="balance">
          {allGroups.map((group, i) => (
            <span key={group.id}>{i > 0 ? ' · ' : ''}{group.rows.length} {group.label.toLowerCase()}</span>
          ))}
        </p>
        <p>All times IST</p>
      </header>
      <View groups={groups} />
      <footer>A dash means the completion time was not recorded.</footer>
    </main>
  );
}
