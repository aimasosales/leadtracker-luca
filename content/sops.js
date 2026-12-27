// ALL THE SOP WORDS LIVE HERE. Edit, push to main, and the site updates itself.
// The site asks for the passcode, but this repo is public. Keep lead names, numbers and emails out of this file.
module.exports = {
  updated: "26 Dec 2026",

  // Paste a link between the quotes when it is ready. Empty = shows "link not added yet".
  links: {
    booking: "https://calendly.com/dynastyinnercircle/30min",
    form: "",
    precallPage: "",
    lucaVideo: "",
    brandProof: "",
    groupPreview: ""
  },

  // 1. WHERE THEY CAME FROM
  sources: [
    { id: "form", name: "Filled the form", heat: "Hot", speed: "Within 5 minutes",
      say: ["Hey [name], it's [you] from Luca's team. Got your form, you said you want [their goal]", "What have you tried so far?"],
      notes: ["Read the form first, don't ask what they already answered", "Left a number? Call them first, then message"] },
    { id: "story", name: "Replied to a story", heat: "Warm", speed: "Within 1 hour",
      say: ["Hey [name], it's [you] from Luca's team. Saw you replied to his story", "What made you reach out?"],
      notes: ["Check which story it was, that tells you what they think they're getting"] },
    { id: "dm", name: "Messaged Luca first", heat: "Warm", speed: "Within 1 hour",
      say: ["Hey [name], [you] here from Luca's team", "[Answer what they asked in one line]. What are you building right now?"],
      notes: ["Answer their question first, then ask yours"] },
    { id: "intro", name: "Sent by Gan or a friend", heat: "Hot", speed: "Same day",
      say: ["Hey [name], it's [you] from Luca's team. [Who sent them] said we should talk", "What are you working on at the moment?"],
      notes: ["Ask the person who sent them for one line about the lead first"] },
    { id: "comment", name: "Commented on a post", heat: "Cool", speed: "Same day",
      say: ["Hey [name], [you] from Luca's team. Saw your comment on [the post]", "Are you building something yourself?"],
      notes: ["A comment isn't a lead yet. No answer? Leave it"] },
    { id: "back", name: "Said \"message me later\"", heat: "Warm", speed: "On the date you saved",
      say: ["Hey [name], [you] from Luca's team. You said [month] would be better for [their goal]", "Is that still on?"],
      notes: ["Use their own words from last time", "Chat locked in Mochi? Ask Luca to send it from Instagram"] }
  ],

  // 2. WHAT THEY WANT decides how you talk about it
  offers: {
    network: {
      name: "They want the network",
      hear: ["\"I want to meet people like that\"", "\"How do I get in the circle?\"", "\"I need contacts in China\""],
      frame: "Talk about it like a group chat",
      why: "It's easy to picture: a private group chat with the founders Luca works with. You need something, you ask in there.",
      steps: [
        { t: "Find out who they need", say: ["Who are you trying to meet?", "What would you do with that contact if you had it tomorrow?"], note: "A real answer means a real reason. \"Just networking\" means keep asking." },
        { t: "Paint the group chat", say: ["So it's a private group chat with the founders Luca works with", "Say you're stuck on something, a supplier, a company setup, a city you don't know. You ask in there instead of cold messaging people"], note: "Use the thing they just told you as the example." },
        { t: "Say how you get in", say: ["You don't buy the chat by itself, it comes with working with Luca", "He sorts out how you come across first, so people in there actually want to talk to you"], note: "Always say this one. The group is never sold alone." },
        { t: "Move to their page", say: ["If someone in there clicked on your page right now, what would they think?"], note: "This is the bridge to what Luca does." }
      ],
      never: ["Promise an intro to a certain person", "Say how many people are inside, or name anyone", "Sell a meetup or a seat at an event"]
    },
    brand: {
      name: "They want a personal brand",
      hear: ["\"I want to grow my page\"", "\"I want clients from Instagram\"", "\"I don't know what to post\""],
      frame: "Talk about who should be messaging them",
      why: "Views are not the point. The point is the right person lands on their page and takes them seriously.",
      steps: [
        { t: "Find out what it's for", say: ["What do you want the page to bring you, clients, investors, partners?", "What do you get from it right now?"], note: "Clients, deals or respect. Write down which one." },
        { t: "Find what's stopping them", say: ["What have you tried already?", "What made you stop?"], note: "Usually time, not knowing what to say, or a bad agency." },
        { t: "Say what Luca does", say: ["Luca plans it, films it with you and his team edits it", "It's about one filming day a month, so it doesn't eat your week"], note: "Match it to what stopped them. No time? Lead with the one day." },
        { t: "Add the group chat last", say: ["You'd also be in the private group chat with the other founders he works with"], note: "It's the bonus here, not the pitch." }
      ],
      never: ["Promise followers, views or money", "Compliment their page to butter them up, ask about it instead", "Say Luca teaches ecom"]
    },
    both: {
      name: "Both, or not sure",
      hear: ["\"Bit of everything\"", "\"What do you guys do?\""],
      frame: "Ask one question, then pick a side",
      why: "Don't pitch two things at once. Get them to choose.",
      steps: [
        { t: "Make them pick", say: ["If you could only fix one this year, better people around you or a page that brings you business, which one?"], note: "People: go network. Page: go brand." }
      ],
      never: ["Explain everything Luca does in one message"]
    }
  },

  // 3. THE MASTER FLOW. left = fix this first, right = keep moving
  flow: [
    { id: "talk", n: 1, title: "Get them talking", who: "Setter",
      say: ["What are you building right now?", "How long have you been at it?"],
      notes: ["One question per message", "No compliments, just ask about what you see on their page", "Write their answers in Mochi"],
      left: { label: "Dry replies or \"just looking\"", do: "Ask what caught their eye. No real answer, leave it.", link: "#/say/looking" },
      right: { label: "They tell you what they do", do: "Ask what they want." } },
    { id: "want", n: 2, title: "What do they want?", who: "Setter", split: true,
      say: ["Say it's a year from now and this worked, what's different?"],
      notes: ["This answer decides everything you say next"],
      left: { label: "Network", do: "Talk about it like a group chat.", link: "#/setting/network" },
      right: { label: "Personal brand", do: "Talk about who should be messaging them.", link: "#/setting/brand" },
      extra: [ { label: "Both, or not sure", link: "#/setting/both" }, { label: "Ecom help, a job, a free chat", link: "#/say/ecom" } ] },
    { id: "money", n: 3, title: "Can they pay for it?", who: "Setter",
      say: ["Before I share examples, working with Luca starts in the mid four figures", "Is that doable for you right now?"],
      notes: ["Ask before you send the link, never after", "Don't guess from their profile, ask"],
      left: { label: "Not right now", do: "Ask when that changes. Save the date.", link: "#/say/money" },
      right: { label: "Yes", do: "Check who decides." } },
    { id: "decide", n: 4, title: "Who else decides?", who: "Setter",
      say: ["Anyone else who'd decide this with you?"],
      notes: ["Partner, husband, wife, co-founder"],
      left: { label: "Someone else too", do: "Find a time both can join.", link: "#/say/partner" },
      right: { label: "Just them", do: "Send the calendar." } },
    { id: "book", n: 5, title: "Send the calendar", who: "Setter",
      say: ["Sounds like it makes sense to talk. Grab 30 minutes with Luca here: [booking link]", "Tell me once you've picked a time"],
      notes: ["Tell them price comes up on the call, so nobody is surprised"],
      left: { label: "Doesn't book", do: "Same day: ask for a day and book it for them.", link: "#/say/nobook" },
      right: { label: "Booked", do: "Call them now." } },
    { id: "call", n: 6, title: "Call them when they book", who: "Setter", big: true,
      say: ["Hey [name], it's [you] from Luca's team. You just booked for [day], got two minutes?"],
      notes: ["Within 5 minutes of the booking ping", "Check it's daytime where they are"],
      left: { label: "No answer", do: "Call again straight away, then a voice note. Call twice again tonight.", link: "#/booked/noanswer" },
      right: { label: "Picks up", do: "Tell them what the call is for, then what to watch.", link: "#/booked/script" } },
    { id: "watch", n: 7, title: "Did they watch it?", who: "Setter",
      say: ["Did you get to the video? What stood out?"],
      notes: ["Send it right after the phone call", "Ask the next day, not a week later"],
      left: { label: "Not yet", do: "Get a time from them. Ask again then.", link: "#/booked/notwatched" },
      right: { label: "Watched it", do: "Send their exact words to Luca.", link: "#/booked/handover" } },
    { id: "show", n: 8, title: "Do they show up?", who: "Setter, then Luca",
      say: ["Still good for [time] today?"],
      notes: ["Message 24 hours, 2 hours and 10 minutes before"],
      left: { label: "No-show", do: "Message at 5 minutes, then 2 hours later.", link: "#/booked/noshow" },
      right: { label: "On the call", do: "Luca takes it. Write the result down the same day.", link: "#/booked/after" } }
  ],

  // 4. AFTER THEY BOOK
  booked: [
    { id: "script", when: "0 to 5 minutes", title: "The phone call", kind: "call",
      intro: "Two minutes. You're not selling, you're making sure they know what the call is for.",
      lines: [
        ["Open", "Hey [name], it's [you] from Luca's team. You just booked for [day], got two minutes?"],
        ["Ask why", "What made you book it?"],
        ["Dig once", "What have you tried so far, and what happened?"],
        ["Say what the call is", "Luca will look at your page and your business, tell you straight if he can help, and go through the price. If it's not a fit he'll say so"],
        ["Who's joining", "Anyone else who should be on it with you?"],
        ["What to watch", "I'm sending you one thing to watch before. It covers the basics, so the call is all about you"],
        ["Get a time", "When will you get to it, tonight or tomorrow morning?"],
        ["Close", "Cool, I'll check in after. See you [day]"]
      ], note: "Write down why they booked, in their words. Luca opens the call with it." },
    { id: "noanswer", when: "Same day", title: "They didn't pick up", kind: "steps",
      steps: [["Straight away", "Call once more. Many phones let the second call ring through"], ["Then", "Send a 20 second voice note. \"Hey [name], tried to call you, just wanted to say hi before [day]. What made you book?\""], ["Tonight, their time", "Call twice again, then send something that fits them"], ["Next days", "Same two rounds, morning and night, until they reply. They ask us to stop, we stop"]] },
    { id: "send", when: "Right after the call", title: "Send what fits them", kind: "resources",
      say: ["Here it is, it's short. Luca asks everyone to watch it so you don't spend the call on basics", "Tell me what stands out to you"],
      note: "One link at a time. Three links means they watch none." },
    { id: "notwatched", when: "Next day", title: "They haven't watched it", kind: "steps",
      steps: [["First time", "\"No stress, it's quick. Can you get to it tonight?\""], ["Second time", "Send a voice note with the main point in 30 seconds and ask one question about it"], ["Still no", "Keep the call. Tell Luca they haven't watched it"]] },
    { id: "handover", when: "Day before", title: "Tell Luca who's coming", kind: "copy",
      text: "CALL: [day, time, their timezone]\nWHAT THEY DO: \nWANTS: network / brand / both\nWHY THEY BOOKED: (their words)\nMONEY: said yes to mid four figures? Y / N\nWHO DECIDES: \nWATCHED IT: Y / N, what stood out: \nKNOWS LUCA DOESN'T TEACH ECOM: Y / N",
      note: "Goes in the private group with Luca, not in a public chat." },
    { id: "remind", when: "24 hours, 2 hours and 10 minutes before", title: "Remind them", kind: "steps",
      steps: [["Day before", "\"Still good for [time] tomorrow? Have your Instagram open, Luca will look at it with you\""], ["2 hours before", "\"See you at [time], here's the link: [meeting link]\""], ["10 minutes before", "\"Starting in 10: [meeting link]\""]] },
    { id: "noshow", when: "If they don't show", title: "No-show", kind: "steps",
      steps: [["5 minutes in", "\"We're on now, all good?\""], ["2 hours later", "\"Missed you today, no stress. Want another time this week?\""], ["2 days later", "\"Is this still something you want to do, or is later better?\""], ["Second no-show", "No new link. Save a date and come back then"]] },
    { id: "after", when: "Same day as the call", title: "Write the result down", kind: "steps",
      steps: [["Yes", "Luca sends the payment link. Move them in Mochi"], ["Thinking about it", "Get the date they'll decide. Message that day"], ["Not now", "Ask what has to happen first. Save the date"], ["No", "Write the real reason in one line. We need it for next time"]] }
  ],
  // which resource to send. key = a name in links above
  resources: [
    { want: "Everyone", name: "Pre-call page", key: "precallPage", frame: "This is what the call will cover" },
    { want: "Don't know Luca yet", name: "Luca's video", key: "lucaVideo", frame: "This is the quickest way to get who he is" },
    { want: "Personal brand", name: "Before and after of one founder", key: "brandProof", frame: "Is this the kind of thing you want?" },
    { want: "Network", name: "Look inside the group chat", key: "groupPreview", frame: "This is what it looks like inside" }
  ],

  // 5. WHEN THEY SAY...   go: keep = keep going, later = save a date, luca = ask Luca, stop = stop
  says: [
    { id: "isluca", g: "Trust", q: "Is this Luca?", a: ["I'm [you], I'm on his team. The call is with Luca himself"], note: "Say it in your first message. Finding out later kills trust.", go: "keep" },
    { id: "results", g: "Trust", q: "Can I see results?", a: ["Yeah, here's one from a founder he works with", "Is that the kind of thing you want?"], note: "One, not five. Only ones Luca said yes to.", go: "keep" },
    { id: "inside", g: "Network", q: "Who's in the group chat?", a: ["Founders Luca works with. I don't share names in here, same way I wouldn't share yours", "Who were you hoping to find?"], note: "Then use their answer.", go: "keep" },
    { id: "justnetwork", g: "Network", q: "I just want the network", a: ["Makes sense. It comes with working with Luca, he doesn't sell it by itself", "People check your page before they reply. How's yours looking?"], note: "About half of people want this. It's a good sign.", go: "keep" },
    { id: "introme", g: "Network", q: "Can you intro me to someone?", a: ["I can't promise a certain person", "What would you want to talk to them about?"], note: "Never promise an intro.", go: "keep" },
    { id: "free", g: "Network", q: "Can I join for free?", a: ["No, it's for people working with Luca", "Is working with him something you'd look at?"], note: "No commission deals or free seats in the DMs either.", go: "stop" },
    { id: "ecom", g: "Clear it up", q: "Can you help with my store?", a: ["Luca doesn't teach ecom, he builds the personal brand of the person behind it", "Is that something you'd want?"], note: "Lots of people think he teaches ecom. No means stop, nicely.", go: "keep" },
    { id: "looking", g: "Clear it up", q: "Just looking around", a: ["All good, what caught your eye?"], note: "No real answer? Leave it there.", go: "keep" },
    { id: "big", g: "Clear it up", q: "I run a 7 figure business", a: ["Got it. Let me get Luca on this one"], note: "Message Luca straight away with what they do and what they want. He sends a voice note.", go: "luca" },
    { id: "face", g: "Brand", q: "I don't want to show my face", a: ["Fair. Is it privacy, or just not liking the camera?"], note: "Camera shy: keep going. Privacy: ask Luca before you book it.", go: "luca" },
    { id: "notime", g: "Brand", q: "I've got no time for content", a: ["That's why he does it for you, it's about one filming day a month", "Would that work?"], note: "Sell the time back, not the videos.", go: "keep" },
    { id: "agency", g: "Brand", q: "I'm already paying an agency", a: ["How's it going? When does it finish?"], note: "Save the end date and message that week.", go: "later" },
    { id: "howmuch", g: "Money", q: "How much is it?", a: ["It starts in the mid four figures, the exact number depends on what you need", "Is that doable right now?"], note: "Never dodge this one.", go: "keep" },
    { id: "money", g: "Money", q: "I don't have that right now", a: ["All good, thanks for being straight. When do you think that changes?"], note: "Got a date? Save it. No date? Send Luca's content and stop.", go: "later" },
    { id: "partner", g: "Money", q: "I need to ask my partner", a: ["Of course. Pick a time you can both make, saves you explaining it"], note: "Don't book just one of them.", go: "keep" },
    { id: "notnow", g: "Timing", q: "Not now, maybe January", a: ["Makes sense. What needs to happen first?", "I'll message you on [date]"], note: "The one you'll hear most. Always leave with a date.", go: "later" },
    { id: "info", g: "Timing", q: "Send me some info first", a: ["Sure, watch this one: [link]", "Tell me what stands out"], note: "One link. Ask about it tomorrow.", go: "keep" },
    { id: "nobook", g: "Timing", q: "They got the link and never booked", event: true, a: ["Did the times not work? Give me a day and I'll sort it"], note: "Check the calendar the same day you send it.", go: "keep" },
    { id: "quiet", g: "Timing", q: "They went quiet", event: true, a: ["Hey [name], still thinking about [their goal]?"], note: "Message before day 6. Mochi locks the chat after 7 days, then only Luca can message from Instagram.", go: "later" },
    { id: "stop", g: "Clear it up", q: "Wants a job, a free chat or a sure deal", event: true, a: ["Appreciate you reaching out, that's not something we do", "Luca's content is the best place to start"], note: "Tag it and move on.", go: "stop" }
  ],

  // 6. DAILY LIST, ticks reset every day on each person's own phone
  daily: [
    "Every new ping has a reply",
    "Everyone who booked today got a phone call",
    "Tomorrow's calls: watched it, reminded, Luca has the notes",
    "Chats on day 5 got a message before Mochi locks them",
    "People whose date is today got a message",
    "Every call from today has a result written down"
  ],
  rules: [
    "Say you're on Luca's team in the first message",
    "One question per message",
    "No compliments, ask instead",
    "No full stop at the end of every message, it reads like AI",
    "No promises on followers, money or intros",
    "No fake spots or deadlines",
    "The group chat is never sold alone"
  ]
};
