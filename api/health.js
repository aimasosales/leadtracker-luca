// Says whether each leads sheet link still works, in order. No passcode, so it returns true or false only.
module.exports = async (req, res) => {
  const urls = (process.env.LEADS_CSV || '').split(/\s+/).filter(Boolean);
  const leadsLinks = await Promise.all(urls.map(async url => {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
      return r.ok && (r.headers.get('content-type') || '').includes('text/csv') && (await r.text()).toLowerCase().includes('ig handle');
    } catch { return false; }
  }));
  res.setHeader('Cache-Control', 's-maxage=60');
  res.status(200).json({ passcodeSet: !!process.env.TEAM_PASSCODE, leadsLinks });
};
