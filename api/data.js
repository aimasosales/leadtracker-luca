// Checks the passcode on the server, then returns the SOPs, the numbers and totals from the leads sheet.
// The sheet itself stays on the server. No lead's details are sent.
// Set in Vercel > Settings > Environment Variables:
//   TEAM_PASSCODE   the passcode people type
//   LEADS_CSV       one or more CSV links to the leads sheet, separated by spaces, tried in order
//   SHEET_LINKS     JSON with the sheet links for the Links tab, e.g. {"leads":"https://..."}
const { createHash, timingSafeEqual } = require('node:crypto');
const sops = require('../content/sops.js');
const numbers = require('../content/numbers.js');
const links = require('../content/links.js');
const calls = require('../content/calls.js');
const booked = require('../content/booked.js');
const stats = require('../lib/stats.js');

const hash = s => createHash('sha256').update(s).digest();

function withSheets() {
  let sheets = {};
  try { sheets = JSON.parse(process.env.SHEET_LINKS || '{}'); } catch {}
  return links.map(g => ({ ...g, items: g.items.map(i => i.sheet ? { ...i, url: sheets[i.sheet] } : i).filter(i => i.url) }));
}

async function leadsCsv() {
  for (const url of (process.env.LEADS_CSV || '').split(/\s+/).filter(Boolean)) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
      // a sheet that is no longer shared answers with a sign-in page, not a CSV
      if (r.ok && (r.headers.get('content-type') || '').includes('text/csv')) return await r.text();
    } catch {}
  }
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const want = process.env.TEAM_PASSCODE;
  if (!want) return res.status(500).json({ error: 'TEAM_PASSCODE is not set' });
  let got = '';
  try { got = decodeURIComponent(req.headers['x-passcode'] || ''); } catch {}
  if (!timingSafeEqual(hash(got), hash(want))) {
    await new Promise(r => setTimeout(r, 800));
    return res.status(401).json({ error: 'Wrong passcode' });
  }
  const csv = await leadsCsv();
  res.status(200).json({ sops, booked, calls, numbers, links: withSheets(), tracker: csv ? stats(csv) : null });
};
