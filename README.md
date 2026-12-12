# Doodle Wall

Guests scan a QR code, pick a shape, color it on their phone and send it. It pops up live on the big screen.

| Page | Use |
|---|---|
| `index.html` | Phone page (the QR code points here) |
| `display.html` (link: `/display`) | Big screen. Full screen button, double-click or F key. Options: `?title=`, `?tagline=`, `?max=40`, `?e=event-name` |
| `operator.html` (link: `/operator`) | Pick the theme (Christmas, Qatar, New Year, Birthday, Wedding), set title, tagline and a background per theme (colors or a picture), hide drawings, clear the wall, download all as zip (needs the operator code) |

Backend is Supabase (table `doodle_drawings`, bucket `doodle-wall`). Setup SQL is in `supabase/schema.sql`.

Themes: Christmas (snow), Qatar (flag video background with the rope, Wifaq logo and emblem from `assets/qatar`, no map or title, a falcon carries each drawing to the emptiest spot, then drawings float around and bump into each other without overlapping; the middle stays clear for new drawings; default size is small and they only shrink when crowded; a custom picture from the operator replaces the video), New Year (each drawing launches as a firework), Birthday (confetti, balloons lift each drawing), Wedding (falling petals, heart sparkle).
The operator's pick lives in `doodle_events`; the display switches live.

Drawing replay: the phone records every stroke, fill and undo and saves the recording inside the PNG (a `doodle-strokes` text chunk). When a new drawing arrives, the wall redraws it stroke by stroke while it is big in the middle, then sends it to its spot. Every 20 seconds with no new drawing, one drawing on the wall comes to the middle, replays, and goes back. Drawings made before this have no recording and just pop in like before.
