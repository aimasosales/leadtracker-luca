# Dynasty tracking

Leads tracker, numbers and SOPs for the team. Pushing to `main` updates the live site.

| Change | File |
|---|---|
| Scripts, flow, objections, daily list | `content/sops.js` |
| Call flow tab | `content/calls.js` |
| Numbers | `content/numbers.js` |
| Links tab | `content/links.js` |
| How it looks | `public/` |

`api/data.js` checks the passcode on the server and only then sends the content and leads. The passcode and the sheet links are the `TEAM_PASSCODE`, `LEADS_CSV` and `SHEET_LINKS` settings in Vercel. This repo is public, so never put those, or any lead's name, handle or number, in it.
