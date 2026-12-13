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
- **Map.** Every event pinned on an interactive map, colour-coded by category.
- **Saved list.** Saved events stay in your browser with no account. Export them all to your calendar or share the list with a link.
- **Quick search.** Press `/` or `Ctrl + K` anywhere.
- **Also:** dark mode, an installable app with offline support, and a layout that works on phones.

## Confirmed vs expected dates

Every event has `"confirmed": true` or `false`. Confirmed events have dates announced by the organiser or reported by multiple outlets. Expected events (shown in amber) have dates estimated from earlier editions, with a note explaining the estimate. The calendar grid shows only confirmed events.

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

Also update the top-level `"updated"` date. A GitHub Action (`.github/workflows/validate.yml`) checks the file on every push. You can run the same check locally with `node scripts/validate-events.mjs`.

Anyone can suggest an event through the **Suggest an event** issue form.

## Tech

This is a static site with plain HTML, CSS and JavaScript: no build step and no framework. It is hosted free on GitHub Pages. The map uses [Leaflet](https://leafletjs.com) with © OpenStreetMap tiles. The fonts are Bricolage Grotesque and Inter from Google Fonts.

## Disclaimer

Event details come from organisers' public announcements and news reports. They may change, so always confirm with the organiser before you travel or pay. FestRadar is an independent listing site and is not affiliated with any of the events or organisers it lists.
