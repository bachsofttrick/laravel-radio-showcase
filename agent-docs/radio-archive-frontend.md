# Radio Archive Frontend ("The Nightfly Sessions")

The home route (`/`) renders the Inertia Svelte page `resources/js/pages/Archive.svelte`. The page follows `frontend_handoff_spec_radio_archive_app.md`.

## Structure

- `resources/css/app.css` holds the design tokens (`app`, `sidebar`, `card`, `card-hover`, `row-active`, `line`, `primary`, `secondary`, `muted`, `amber`, `amber-glow`, `onair-bg`, `onair-text`, `vu-cream`) and the Inter / JetBrains Mono font stack.
- `resources/js/types/radio.ts` defines broadcast and track types.
- `resources/js/data/broadcasts.ts` holds the DJ profile, the 1997 seed show, and a deterministic show for every year from 1989 to 2011.
- `resources/js/lib/archive-state.svelte.ts` holds `ArchiveState`: tuner year, active show, track selection, play state, elapsed time, volume, favorites, search and queue drawer. Toggle handlers are arrow fields so they can be passed directly to `onclick`.
- `resources/js/components/radio/`:
  - `VuMeter.svelte` (SVG analog meter, animated needle while playing)
  - `EraTuner.svelte` (desktop 1989–2011 rail and compact mobile strip, pointer drag plus arrow key support)
  - `CassetteArt.svelte` (HTML/CSS cassette label with three sizes)
  - `RangeSlider.svelte` (progress and volume slider with keyboard support)
  - `TrackList.svelte`, `NowPlayingCard.svelte`, `Sidebar.svelte`, `PlayerBar.svelte`
  - `DesktopShell.svelte` (shown at `lg` and wider), `MobileNowPlaying.svelte` (shown below `lg`)
  - `Icon.svelte`, `OnAirBadge.svelte`

## Behaviour Notes

- `Archive.svelte` runs the one-second timer while `archive.isPlaying` is true.
- The tuner uses the floor of the tuner year to pick the show, so the seed needle at 1997.8 shows the Oct 14, 1997 show.
- Track selection maps cumulative track durations onto the show duration to set the start timestamp.
- The mobile "Up Next / Broadcast Log" bar opens a bottom sheet with the tracklist.

## Checks

- `npm run types:check`
- `npx vp check resources/js resources/css routes`
- `npm run build`
- `php artisan test --compact`
