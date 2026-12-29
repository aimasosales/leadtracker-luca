// Shown on Home. Totals only, no lead names.
// n: null means we don't have the number. It shows as "No data", never as 0.
// The % on a step is worked out from the step above it.
module.exports = {
  updated: "29 Dec 2026",
  // The first chart. One point per week, starting on that Monday. Use null for a week we have no number for, never 0.
  weekly: {
    updated: "29 Dec 2026",
    partial: true, // the last week isn't over yet. It shows as "so far" and stays out of the 4 week comparison
    weeks: ["2026-09-14", "2026-09-21", "2026-09-28", "2026-10-05", "2026-10-12", "2026-10-19", "2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16", "2026-11-23", "2026-11-30", "2026-12-07", "2026-12-14", "2026-12-21", "2026-12-28"],
    series: [
      { id: "leads", name: "New leads", unit: "leads", source: "Filled the short form or replied to a keyword story. Tally and Mochi, team tests taken out",
        values: [63, 15, 108, 2, 3, 3, 2, 1, 5, 3, 1, 1, 0, 1, 0, 2], marks: { "2026-09-14": "Keyword stories", "2026-09-28": "Keyword stories" },
        say: "174 of the 210 leads replied to keyword stories between 19 Sep and 2 Oct. Everything since has brought 24, with 2 so far this week." },
      { id: "chats", name: "New chats", unit: "chats", source: "Everyone who messaged Luca, leads or not. Mochi, from 15 Sep",
        values: [107, 53, 132, 18, 39, 35, 45, 33, 24, 52, 30, 20, 22, 19, 20, 4],
        say: "People still message every week, even without a keyword story." }
    ]
  },
  top: [
    { label: "Real leads", n: 210, note: "Filled the form or replied to a keyword story" },
    { label: "Good fit", n: 35, of: 210, note: "of real leads" },
    { label: "Booked a call", n: 12, of: 35, note: "of the good fits" },
    { label: "Paid", n: null, note: "Nobody is marked as won in Mochi" }
  ],
  funnels: [
    { title: "Story replies", source: "Mochi, Calendly. Keyword stories, 19 Sep to 2 Oct",
      steps: [["Replied to a keyword story", 174], ["Good fit", 35], ["Booked a call", 12]],
      say: "Every booked call that came from a lead came from here." },
    { title: "Short application", source: "Tally, all time. The first 3 include team tests",
      steps: [["Opened the form", 242], ["Started it", 82], ["Sent it", 53], ["Real people", 37], ["Make $50k+ a month", 12], ["Booked a call", null, "None matched to a booking"]],
      say: "12 people who make $50k+ a month filled this in and none of them show up in Calendly. Start here." },
    { title: "Everyone who messaged", source: "Mochi, 15 Sep to 29 Dec. Includes people who aren't leads",
      steps: [["New chats", 652], ["Qualified", 52], ["Booked", 14]], base: true,
      say: "Percentages here are out of all new chats." }
  ],
  // More charts. Weekly ones use the same weeks as above.
  messages: { title: "Messages each week", source: "Mochi, 15 Sep to 29 Dec, all chats",
    series: [
      { name: "From people", values: [654, 501, 1617, 335, 381, 333, 347, 247, 257, 484, 285, 416, 424, 322, 358, 71] },
      { name: "From Luca's account", values: [542, 412, 1250, 211, 227, 243, 236, 198, 156, 388, 215, 280, 369, 276, 237, 44] }
    ],
    say: "7,032 came in and 5,284 went out." },
  calls: { title: "Sales calls each week", source: "Calendly, by the day of the call. Cancelled ones left out, no-shows included",
    values: [0, 9, 4, 0, 3, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0], unit: "calls",
    say: "19 calls with 17 people. Nothing has been on the calendar since 30 Nov." },
  hours: { title: "When people message", source: "Mochi, 15 Sep to 29 Dec, Malaysia and China time",
    values: [447, 606, 252, 168, 119, 111, 80, 61, 97, 121, 92, 205, 414, 238, 266, 271, 386, 405, 404, 449, 402, 415, 509, 514], hot: [22, 23, 0, 1], unit: "messages",
    say: "30% of messages come in between 10pm and 2am." },
  speed: { title: "How long people wait for a reply", source: "Mochi, 30 Nov to 29 Dec, 30 replies",
    labels: ["5m", "15m", "30m", "1h", "3h", "12h", "24h", "24h+"],
    tips: ["Under 5 minutes", "5 to 15 minutes", "15 to 30 minutes", "30 to 60 minutes", "1 to 3 hours", "3 to 12 hours", "12 to 24 hours", "Over 24 hours"],
    values: [3, 0, 0, 1, 2, 5, 7, 12], hot: [7], unit: "replies",
    say: "Half of replies take over 21 hours." },
  donuts: [
    { title: "Where the leads came from", source: "Mochi and Tally. The one person who did both counts as a story reply", total: 210,
      parts: [["Keyword story", 174], ["Short form", 36]] },
    { title: "The 17 people who booked", source: "Calendly and call notes", total: 17,
      parts: [["Result written down", 11], ["Result not written down", 5], ["No-show", 1]] },
    { title: "Where the 49 good fits stopped", source: "Mochi chats, includes people who never opted in", total: 49,
      parts: [["Chatted, no call set up", 24], ["Booked, no yes yet", 13], ["Call came up, never booked", 11], ["No-show", 1]] }
  ],
  splits: [
    { title: "Where form leads are based", source: "Short form, real people only", total: 37,
      parts: [["China", 10], ["Europe", 7], ["India", 7], ["Rest of Asia", 6], ["Australia", 4], ["Dubai and Mexico", 2], ["Not clear", 1]] }
  ],
  missing: [
    ["Website visits", "Nothing was counted before 26 Dec. Turned on that day, but the live domain isn't connected to that Vercel project yet"],
    ["Long application", "Opened 25 times, nobody has started it"],
    ["Which keyword each lead used", "Mochi doesn't save it, it needs a tag"],
    ["Clicks to the Telegram waitlist", "Not tracked yet"]
  ]
};
