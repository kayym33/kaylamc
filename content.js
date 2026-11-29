// Everything the site says lives here. Edit this file to change the words,
// add a project, or fill in a section; site.js draws it. Sections with
// nothing in them stay hidden, so there are never placeholders on the
// live site. Text is plain (no HTML needed); it's escaped when drawn.

export const content = {
  name: "kayla mcdade",
  // A line or two under your name.
  intro: "hii, i'm kayla ^^ software engineer at JPMorgan Chase and software engineering student at strathclyde, based in glasgow. outside work i build small apps i use every day.",

  // Where you are now: [{what, where, when, note}]
  now: [
    { what: "software engineer industrial placement intern", where: "JPMorgan Chase & Co. · AWM, glasgow", when: "2026 –", note: "" },
    { what: "BSc software engineering", where: "University of Strathclyde", when: "graduating 2028", note: "" },
  ],

  // Projects, in order. `images` are files in images/ (screenshots made
  // with pretend data). `links` is [label, url] pairs. Leave images empty
  // for an ASCII placeholder. Two landscape shots: add `even: true`.
  projects: [
    {
      name: "t1ld3",
      tagline: "a desktop hub for windows and linux, with a phone app",
      about: "a launcher, a today briefing, weather, to-dos, a calendar with reminders, a cookbook with cooking timers and a habit tracker, plus a spotify player that pops out and stays on top. everything syncs to an iPhone home-screen app with push notifications. day and night themes, album art drawn as dithered ASCII.",
      stack: ["python", "customtkinter", "spotify API", "supabase", "javascript PWA", "web push"],
      images: [
        ["t1ld3-desktop.jpg", "t1ld3's desktop hub: the launcher, today's briefing, now playing with ASCII album art, weather and to-dos"],
        ["t1ld3-phone.jpg", "t1ld3's phone app at night: today's events and to-dos"],
      ],
      links: [["phone app", "https://t1ld3.kaylamc.uk"], ["code", "https://github.com/kayym33/resonance"], ["download", "https://github.com/kayym33/resonance/releases/latest"]],
    },
    {
      name: "d4sh",
      tagline: "t1ld3 on a little screen on my wall",
      about: "a dashboard for a cheap 7-inch tablet in kiosk mode: the time, the weather, what's playing and today's plans at a glance, with swipeable pages for music, weather, to-dos, habits, the calendar and the cookbook (with big timers in cooking mode). after a minute untouched it fades to a calm clock. it shares t1ld3's account, so ticking off a habit on the wall shows up everywhere.",
      stack: ["javascript", "spotify API", "open-meteo", "supabase", "kiosk tablet"],
      // even: the shots share the width (both landscape).
      even: true,
      images: [
        ["d4sh-home.jpg", "d4sh's home page in the day: a big clock, weather, now playing and today's plans"],
        ["d4sh-music.jpg", "d4sh's music page at night, with the album art drawn in ASCII"],
      ],
      // Real photos, shown as a 2x2 grid under the screenshots.
      photos: [
        ["d4sh-wall-home.jpg", "the tablet on a wall at night, showing d4sh's home page"],
        ["d4sh-wall-music.jpg", "d4sh on the wall playing a song, the album art drawn in blue ASCII"],
        ["d4sh-wall-weather.jpg", "d4sh's weather page on the wall: hourly and daily forecasts"],
        ["d4sh-wall-calm.jpg", "d4sh in calm mode on the wall: just the time, the weather and the song"],
      ],
      links: [["open it", "https://t1ld3.kaylamc.uk/d4sh"], ["code", "https://github.com/kayym33/resonance/tree/main/phone/d4sh"]],
    },
    {
      name: "f1nanc3",
      tagline: "where your money goes, from your bank statements",
      about: "import a bank statement and see the month: categories that learn from your corrections, subscriptions and bills with links to cancel them, a budget built from your own spending, a savings goal, charts, a 'river' of your money in ASCII, and notifications when a budget gets close. a PIN lock and a privacy mode that blurs every amount. no build step, no tracking.",
      stack: ["javascript", "supabase", "postgres row-level security", "edge functions", "PWA"],
      images: [
        ["f1nanc3-river.jpg", "f1nanc3's river: a month's spending flowing into categories, drawn in ASCII"],
        ["f1nanc3-phone.jpg", "f1nanc3's budget page on a phone, at night"],
      ],
      links: [["open it", "https://f1nanc3.kaylamc.uk"], ["code", "https://github.com/kayym33/f1nanc3"]],
    },
    {
      name: "weave",
      tagline: "markdown to HTML, in python",
      about: "a command-line tool that turns a markdown file into an HTML page, with its own parser and writer.",
      stack: ["python", "CLI"],
      images: [["weave.jpg", "weave turning a markdown file into HTML in the terminal"]],
      links: [["code", "https://github.com/kayym33/weave"]],
    },
  ],

  // Anything else worth showing: certificates, hackathons, awards, hobbies.
  // [{title, detail, link}], e.g.
  // { title: "JPMC software engineering job simulation", detail: "Forage, 2025", link: "https://..." },
  more: [
    { title: "pride business resource group", detail: "committee member at JPMorgan Chase", link: "" },
    { title: "JPMorgan Chase software engineering job simulation", detail: "Forage", link: "" },
    { title: "cooking", detail: "hence the cookbook in t1ld3", link: "" },
    { title: "music", detail: "especially squeezing out the best audio quality i can", link: "" },
  ],

  // Skills, grouped: {group: [items]}
  skills: {
    languages: ["java", "python", "javascript", "C", "haskell", "SQL"],
    web: ["HTML", "CSS", "react", "PWAs", "supabase"],
    "how i work": ["git", "testing", "debugging", "documentation"],
  },

  // The uses page (uses.html): what i use day to day, in groups.
  // Each item is [what, which, note]; the note can be "".
  uses: [
    { group: "computer", items: [
      ["laptop", "asus vivobook s 16", ""],
      ["os", "ubuntu 24", "with GNOME"],
    ] },
    { group: "code", items: [
      ["editor", "vs code", "and nano for quick edits"],
      ["shell", "zsh", ""],
      ["backend", "supabase", "behind t1ld3 and f1nanc3"],
    ] },
    { group: "audio", items: [
      ["earphones", "truthear x crinacle zero:2", "straight into my phone"],
      ["music", "spotify", "on lossless"],
    ] },
    { group: "my own apps", items: [
      ["desktop", "t1ld3", "my hub, opened with a keyboard shortcut"],
      ["phone", "t1ld3 and f1nanc3", "as home-screen apps on my iPhone"],
      ["wall", "d4sh", "on an amazon fire 7 in kiosk mode"],
    ] },
  ],

  // Contact and links: [label, url]. e.g. ["linkedin", "https://www.linkedin.com/in/..."],
  // ["email", "mailto:you@example.com"]. Shown in the header and at the bottom.
  links: [["github", "https://github.com/kayym33"], ["email", "mailto:km@kaylamc.uk"]],

  // A CV to download: a file in this folder, e.g. "kayla-mcdade-cv.pdf". "" hides it.
  cv: "",
};
