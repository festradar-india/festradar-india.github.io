# FestRadar

**Every fest, hackathon and festival in India. One radar.**

FestRadar is a free, sign-up-free website for discovering college fests, hackathons, concerts, literature festivals, expos and cultural festivals across India.

**Live site:** https://uchathyakg-bit.github.io/festradar/

## Features

- **Live status that updates itself.** Every visit uses today's date in India time to sort events into *Live now*, *Upcoming* and *Past*, recalculate countdowns and deadlines, and drop finished events from the main lists.
- **Radar home page.** Upcoming events are plotted by how soon they start, with a "next big thing" countdown, featured picks, the next 30 days, registration deadlines and top cities.
- **Explore with filters.** Filter by category, status, weekend / next 7 / next 30 days, month, state, city, online or in-person, free entry and confirmed dates. Show results as a grid or a list, sorted by date, popularity, deadline or A–Z.
- **Event pages.** Each has a countdown, venue map, Google / Outlook / Apple (.ics) calendar export, WhatsApp / X / LinkedIn sharing, similar events, nearby events and a link to the source.
- **Calendar.** A month grid of confirmed events, a "running all month" strip for long seasons, and a separate list of events whose dates are still expected.
- **Season timeline.** Every event of the next 3, 6 or 12 months shown as bars on one timeline, grouped by category, with a line marking today. It makes clashes and free weekends easy to spot.
- **Near me.** Sort events by distance from where you are, or zoom the map to your location. Your location never leaves your browser.
- **Poster download.** Make a 1080×1350 poster of any event, ready for an Instagram story or WhatsApp status.
- **Surprise me.** The dice button in the header, or the link `#/surprise`, opens a random upcoming event.
- **Map.** Every event pinned on an interactive map, colour-coded by category.
- **Saved list.** Saved events stay in your browser with no account. Export them all to your calendar or share the list with a link.
- **Quick search.** Press `/` or `Ctrl + K` anywhere.
- **Also:** dark mode, an installable app with offline support, and a layout that works on phones.

## Confirmed vs expected dates

Every event has `"confirmed": true` or `false`. Confirmed events have dates announced by the organiser or reported by multiple outlets. Expected events (shown in amber) have dates estimated from earlier editions, with a note explaining the estimate. The calendar grid shows only confirmed events.

## Yearly events roll forward by themselves

The site keeps listing upcoming events even if nobody edits the data. Events with a `"recurs"` value repeat every year. Once the latest edition in a `"series"` has ended, the browser adds the next edition one year later as **Expected**:

- `"recurs": "fixed"` is for events held on the same days every year, such as Republic Day on 26 January or Hornbill on 1–10 December. The projected edition shows the exact expected days.
- `"recurs": "yearly"` is for events held around the same time each year. The projected edition shows only the month.

A projected edition borrows the last edition's details, labelled as such. It disappears as soon as a real entry with the same `"series"` and a later start date is added to `events.json`. Leave `recurs` out for one-off events, events that skip years (Aero India is held every two years), events whose host city rotates (ICPC regionals) and lunar-calendar festivals whose month moves (Holi, Goa Carnival).

## Updating events

All data lives in [`data/events.json`](data/events.json). To add or fix an event, edit that file on GitHub and commit. The site updates within a minute or two.

```jsonc
{
  "id": "mood-indigo-2027",            // unique, lowercase-with-dashes
  "title": "Mood Indigo 2027",
  "short": "Mood Indigo",              // big text on the generated cover
  "org": "IIT Bombay",
  "category": "cultural",              // cultural | tech | hackathon | conference | music | arts | culture | sports
  "tags": ["pro-shows", "music"],
  "city": "Mumbai", "state": "Maharashtra", "venue": "IIT Bombay campus, Powai",
  "lat": 19.1334, "lng": 72.9133,      // null for online / multi-city events
  "start": "2027-12-18", "end": "2027-12-21",
  "confirmed": true,                   // false → also add "dateLabel" and a "note"
  "series": "mood-indigo", "recurs": "yearly", // optional: same series for every edition; recurs = yearly | fixed
  "deadline": "2027-12-01",            // optional registration deadline
  "mode": "offline",                   // offline | online | hybrid
  "entry": "free-reg",                 // free | free-reg | paid | varies
  "price": "Free for students with registration",
  "about": "One or two sentences.",
  "highlights": ["…", "…"],
  "website": "https://…",
  "source": "https://…",               // where the dates came from
  "featured": false, "hype": 90        // hype (0–100) is used for "Most popular" sorting
}
```

When you add the next edition of a recurring event, give it a new `id` and the **same** `series` and `recurs` values. When you clean out old events, always keep the latest edition of each recurring series, even after it has ended, until its next edition is in the file: the roll-forward projects from it.

Also update the top-level `"updated"` date. A GitHub Action (`.github/workflows/validate.yml`) checks the file on every push. You can run the same check locally with `node scripts/validate-events.mjs`.

Anyone can suggest an event through the **Suggest an event** issue form.

## Tech

This is a static site with plain HTML, CSS and JavaScript: no build step and no framework. It is hosted free on GitHub Pages. The map uses [Leaflet](https://leafletjs.com) with © OpenStreetMap tiles. The fonts are Bricolage Grotesque and Inter from Google Fonts.

## Disclaimer

Event details come from organisers' public announcements and news reports. They may change, so always confirm with the organiser before you travel or pay. FestRadar is an independent listing site and is not affiliated with any of the events or organisers it lists.
