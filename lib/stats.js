// Turns the leads sheet into totals. Only what this returns is sent to the browser: no handles, notes or objections.
const STAGES = ['Messaged', 'Replied', 'In conversation', 'Call booked', 'Proposal sent', 'Won', 'Nurture', 'Lost'];
const ACCOUNTS = ['GHK', 'Luca'];

function parseCsv(t) {
  const rows = [[]];
  let v = '', quoted = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (quoted) {
      if (c !== '"') v += c;
      else if (t[i + 1] === '"') { v += '"'; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(v); v = ''; }
    else if (c === '\n') { rows.at(-1).push(v); v = ''; rows.push([]); }
    else if (c !== '\r') v += c;
  }
  rows.at(-1).push(v);
  const head = rows.shift().map(x => x.trim().toLowerCase());
  return rows.filter(r => r.some(Boolean)).map(r => Object.fromEntries(head.map((k, i) => [k, (r[i] || '').trim()])));
}

// The sheet has one row per update. Later rows for the same handle only fill in what changed.
function mergeByLead(rows) {
  const leads = new Map();
  rows.sort((a, b) => (a['submitted at'] || '').localeCompare(b['submitted at'] || ''));
  for (const r of rows) {
    const key = (r['ig handle'] || '').toLowerCase().replace(/^.*instagram\.com\/|^@|[\/?].*$/g, '');
    if (!key) continue;
    const lead = leads.get(key) || { seen: new Set() };
    for (const [name, value] of Object.entries(r)) if (value) lead[name] = value;
    lead.stage = lead.stage || 'Messaged';
    lead.seen.add(lead.stage);
    leads.set(key, lead);
  }
  return [...leads.values()];
}

module.exports = csv => {
  const leads = mergeByLead(parseCsv(csv));
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kuala_Lumpur' });
  const open = leads.filter(l => l.stage !== 'Won' && l.stage !== 'Lost');
  const reached = from => leads.filter(l => STAGES.slice(from, 6).some(s => l.seen.has(s))).length;
  return {
    total: leads.length,
    replied: reached(1),
    reachedCall: reached(3),
    due: open.filter(l => l['next follow up'] && l['next follow up'] <= today).length,
    noDate: open.filter(l => !l['next follow up']).length,
    stages: STAGES.map(s => [s, leads.filter(l => l.stage === s).length]),
    accounts: ACCOUNTS.map(a => [a, leads.filter(l => l['outreached from'] === a).length])
  };
};
