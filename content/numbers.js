// Shown in the Numbers tab. Totals only, no lead names.
// n: null means we don't have the number. It shows as "No data", never as 0.
// The % on a step is worked out from the step above it.
module.exports = {
  updated: "26 Dec 2026",
  // The chart on the Numbers tab. One point per week, starting on that Monday. Use null for a week we have no number for, never 0.
  weekly: {
    updated: "27 Dec 2026",
    weeks: ["2026-09-14", "2026-09-21", "2026-09-28", "2026-10-05", "2026-10-12", "2026-10-19", "2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16", "2026-11-23", "2026-11-30", "2026-12-07", "2026-12-14", "2026-12-21"],
    series: [
      { id: "leads", name: "New leads", unit: "leads", source: "Filled the short form or replied to a keyword story. Tally and Mochi, team tests taken out",
        values: [63, 15, 108, 2, 3, 3, 2, 1, 5, 3, 1, 1, 0, 1, 0], marks: { "2026-09-14": "Keyword stories", "2026-09-28": "Keyword stories" },
        say: "174 of the 208 leads replied to keyword stories between 19 Sep and 2 Oct. The 12 weeks since brought 22." },
      { id: "chats", name: "New chats", unit: "chats", source: "Everyone who messaged Luca, leads or not. Mochi, from 15 Sep",
        values: [107, 53, 132, 18, 39, 35, 45, 33, 24, 52, 30, 20, 22, 19, 19],
        say: "People still message every week, even without a keyword story." }
    ]
  },
  top: [
    { label: "Real leads", n: 208, note: "Filled the form or replied to a keyword story" },
    { label: "Good fit", n: 35, of: 208, note: "of real leads" },
    { label: "Booked a call", n: 12, of: 35, note: "of the good fits" },
    { label: "Paid", n: null, note: "Nobody is marked as won in Mochi" }
  ],
  funnels: [
    { title: "Story replies", source: "Mochi, Calendly. 3 keyword stories, 19 Sep to 2 Oct",
      steps: [["Replied to a keyword story", 174], ["Good fit", 35], ["Booked a call", 12]],
      say: "Every booked call that came from a lead came from here." },
    { title: "Short application", source: "Tally, all time. The first 3 include team tests",
      steps: [["Opened the form", 233], ["Started it", 75], ["Sent it", 47], ["Real people", 35], ["Make $50k+ a month", 11], ["Booked a call", null, "None matched to a booking"]],
      say: "11 people who make $50k+ a month filled this in and none of them show up in Calendly. Start here." },
    { title: "Everyone who messaged", source: "Mochi, 15 Sep to 26 Dec. Includes people who aren't leads",
      steps: [["New chats", 645], ["Qualified", 52], ["Booked", 14]], base: true,
      say: "Percentages here are out of all new chats." }
  ],
  splits: [
    { title: "What happened to the 17 people who booked", source: "Calendly and call notes", total: 17,
      parts: [["Result written down", 11], ["Result not written down", 5], ["No-show", 1]] },
    { title: "Where the 49 good fits stopped", source: "Mochi chats, includes people who never opted in", total: 49,
      parts: [["Chatted, no call set up", 24], ["Booked, no yes yet", 13], ["Call came up, never booked", 11], ["No-show", 1]] },
    { title: "How fast we reply", source: "Mochi, 27 Nov to 26 Dec. Half of replies take over 21 hours", total: 41,
      parts: [["Under 5 minutes", 3], ["30 to 60 minutes", 1], ["1 to 24 hours", 20], ["Over a day", 17]] }
  ],
  missing: [
    ["Website visits", "Nothing was counted before 26 Dec. Turned on that day, but the live domain isn't connected to that Vercel project yet"],
    ["Long application", "Opened 25 times, nobody has started it"],
    ["Which keyword each lead used", "Mochi doesn't save it, it needs a tag"],
    ["Clicks to the Telegram waitlist", "Not tracked yet"]
  ]
};
