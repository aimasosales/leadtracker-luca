// Shown in the Links tab, only after the passcode.
// sheet: a name in the SHEET_LINKS setting in Vercel. Anyone with those links can read the leads, so never paste them here.
module.exports = [
  { group: "Leads tracker", items: [
    { name: "Log a lead form", url: "https://tally.so/r/9Ndp44", note: "Fills the Leads tab here" },
    { name: "Leads sheet", sheet: "leads", note: "Every update anyone logged" }
  ] },
  { group: "Short application (the live one)", items: [
    { name: "dynastycircle.com", url: "https://dynastycircle.com", note: "The form, then the Telegram waitlist and Shanghai" },
    { name: "Raw form", url: "https://tally.so/r/7RQ7lP", note: "Same form without the site" },
    { name: "Short application sheet", sheet: "short", note: "Who applied" }
  ] },
  { group: "Long application", items: [
    { name: "Long form", url: "https://tally.so/r/EkyxNo", note: "Asks about money, bottleneck and how they found Luca" },
    { name: "Long application sheet", sheet: "long", note: "No answers yet" }
  ] },
  { group: "Booking", items: [
    { name: "30 minutes with Luca", url: "https://calendly.com/dynastyinnercircle/30min", note: "Send only after money and who decides" }
  ] }
];
