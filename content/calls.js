// THE CALL FLOW TAB. This repo is public, so no lead names in here.
// say = a line they can tap to copy. t = a plain note.
// color: blue = in the DMs, gold = ask or wait, green = moving to yes, purple = the call, grey = leave it there
// next: the box that follows. ask: the choices that split the path.
module.exports = {
  title: "Pitch or no pitch",
  boxes: {
    "1": { n: "1", title: "Lead", sub: "Story keyword reply or form", color: "blue", next: "2",
      items: [{ t: "Reply fast, one line, no essay" }, { say: "What made you reach out: your own brand, or the network?" }, { t: "Brand = main offer. Network = the Circle, comes as the bonus" }, { t: "Ecom help or partnership = not this call" }] },
    "2": { n: "2", title: "Qualify in the DM", sub: "One question at a time", color: "blue", next: "3",
      items: [{ say: "What's the business, and is it running?" }, { say: "What should the brand bring you?" }, { say: "Is a five-figure budget realistic for this?" }, { say: "Anyone else you'd want in on the decision?" }] },
    "3": { n: "3", title: "Ask where they are", color: "gold",
      items: [{ say: "Do you already know you want this, want to understand it first, or is it a later thing? All fine" }],
      ask: [{ label: "Already sold", to: "A" }, { label: "Wants to understand", to: "B" }, { label: "Later, not now", to: "C" }] },
    "A": { n: "A", title: "Already sold", color: "green", next: "7",
      items: [{ t: "Skip the script" }, { t: "Text, or a 15 to 30 min call" }, { t: "Only: price, payment, dates" }, { t: "Go straight to box 7" }] },
    "B": { n: "B", title: "Wants to understand", color: "gold", next: "4",
      items: [{ t: "Send offer video + pre-call video" }, { t: "Say the price range before the call" }, { t: "45 min call, they pick who joins" }, { t: "Go to box 4" }] },
    "C": { n: "C", title: "Later, not now", color: "grey", end: "Leave it there until their date",
      items: [{ t: "Don't push a call" }, { t: "Send the video, leave it there" }, { say: "When should I check back?" }, { t: "One check-in on their date" }] },
    "4": { n: "4", title: "The call, first half", sub: "No pitch yet", color: "purple", next: "5",
      items: [{ say: "This is to see if your brand is worth building with us. No pitch unless you want it" }, { t: "Their business, what they want, what a weak profile has cost them" }, { t: "Luca works out their angle live. This is what sells it" }] },
    "5": { n: "5", title: "Ask permission", color: "gold",
      items: [{ say: "Want me to show you how we'd do it, or leave it here for today?" }],
      ask: [{ label: "Yes", to: "6A" }, { label: "Not today", to: "6B" }] },
    "6A": { n: "6A", title: "Pitch", color: "green",
      items: [{ t: "Rich: price and payment first, then reasons" }, { t: "Semi-rich: reasons first, price last, in private" }, { t: "What's included, time needed, no guaranteed results" }, { say: "What's missing for you to decide?", t: "Then stop talking" }],
      ask: [{ label: "They say yes", to: "7" }, { label: "They need time", to: "8" }] },
    "6B": { n: "6B", title: "No pitch", color: "grey", end: "They picked the next step",
      items: [{ t: "They leave with their angle, free" }, { t: "Send a 3-line recap + the offer video" }, { t: "They pick the next step and the date" }, { t: "Not a fit? Say it straight, point to free content" }] },
    "7": { n: "7", title: "Yes", color: "green", end: "Signed",
      items: [{ t: "Amount, split and dates in writing" }, { t: "Payment link, not a loose chat" }, { t: "WhatsApp group the same day" }, { t: "Interview + 2 shoot dates locked" }] },
    "8": { n: "8", title: "Needs time: 48 hours", color: "gold", next: "9",
      items: [{ t: "Send price, terms, scope in writing" }, { t: "Clock starts when they say \"all clear\"" }, { t: "Act in 48h = a real extra" }, { t: "They act themselves, no chasing" }] },
    "9": { n: "", title: "After 48 hours", color: "grey", end: "Result logged",
      items: [{ t: "The extra ends, the offer stays" }, { t: "One message, then their date" }, { t: "No fake deadline, no guilt" }, { t: "Log the result the same day" }] }
  }
};
