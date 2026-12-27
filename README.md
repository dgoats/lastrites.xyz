# Last Rites: On the Right to Erasure

**Dylan Gauthier, 2026** · [lastrites.xyz](https://lastrites.xyz)

> We are 8 billion souls, most of whom live beside a digital shadow, a data body that is kept alive in
> data centers, on server farms, and can be bought and sold by brokers and harvesters. *Last Rites* is a tool to
> explore where your data body is housed, a space to reflect on what we want to preserve, and a prompt to set your
> data free when you pass.

*Last Rites* is a self-guided web work for drawing down your data body: everything about you held online,
from data broker files and people-search listings to breached accounts and the trails you left yourself.
Laid out like an old census ledger, it walks you through finding each record and asking for its erasure,
writes the deletion letters, and keeps count. Each removal darkens a fired-clay funerary urn with ash;
the urn's form comes from your name, and no two are alike. A *Post-Mortem* section turns your wishes for
your accounts after death into a printable, signable document, *Spells for Coming Forth by Day*, to keep
with your will.

## History

In 2020, Dylan Gauthier made [*Dead Souls*](https://dylangauthier.info/deadsouls-xyz) and
*Delete Me When I'm Gone: An Ethical Framework for Drawing Down Our Online Data Bodies* for
[Eyebeam's Rapid Response for a Better Digital Future](https://eyebeam.org/artists/dylan-gauthier).
It was artistic research into the right to be forgotten, and an open-source toolkit for our descendants
to reclaim our data bodies after death. The title came from Gogol's novel, in which a swindler buys up
dead serfs who are still counted on the census and still worth something on paper. Data brokers trade
in the same kind of soul.

*Last Rites* (2026) is a stand-alone work that continues that project. Six years on, the data body is
heavier: data centers used about 415 TWh of electricity in 2024, and the IEA expects that to double by
2030. The last instructions borrow their title from the Egyptian Book of the Dead. "Data body" is
Critical Art Ensemble's term (Ars Electronica, 1995).

More of Dylan's work: [dylangauthier.info](https://dylangauthier.info)

Published by [Minor Islands, LLC](https://minorislands.work/).

## Privacy

Nothing you enter leaves your device. Your details, progress and plan live only in your browser's
local storage, for as long as you choose, and one button erases them. There are no accounts, cookies,
analytics or third-party scripts; fonts and the PDF maker are served from this site.

The one exception is the optional **urn gallery**, which stores an urn's shape and the month it was placed,
with no name and nothing about your progress, under a random key made on your device. Taking your urn out, or resetting, deletes it.

## How it's built

A single static page with no build step, hosted on GitHub Pages: `index.html` (page and styles) and
`app.js` (all the code). The page's Content-Security-Policy only lets it load files from this site and
talk to the Supabase gallery, so if you ever add an outside script, font or service, add its address there too.

- `lib/jspdf.umd.min.js`: [jsPDF](https://github.com/parallax/jsPDF) (MIT), makes the PDF on your device.
- `fonts/`: Instrument Serif and Inter Tight (SIL Open Font License), via Fontsource.
- `supabase.sql`: the gallery database. Paste it into a Supabase project's SQL Editor and run it, then set
  `SB_URL` and `SB_KEY` in `index.html` to the project URL and anon public key. The table is locked:
  the public key can only read the `gallery` view and call `place_urn` / `remove_urn`. Until the keys are
  set, the gallery stays hidden and the rest of the site works as normal.

## Credits and license

The data broker list is adapted from Yael Grauer's
[Big Ass Data Broker Opt-Out List](https://github.com/yaelwrites/Big-Ass-Data-Broker-Opt-Out-List)
(CC BY-NC-SA 4.0), so *Last Rites* is non-commercial and is shared under the same license,
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). © 2026 Dylan Gauthier.

## Editing text

Open https://lastrites.xyz/?edit to turn on edit mode (only for whoever opens that address; visitors never
load `edit.js`). Tap any text to change it, then press **Copy changes** for a list of every change with
where it is, what it was and what it is now. Changes stay in that browser until copied or cleared; nothing is
saved to the site until the list is applied to `index.html` (page text) or `app.js` (text the code makes,
marked "made by app.js").
