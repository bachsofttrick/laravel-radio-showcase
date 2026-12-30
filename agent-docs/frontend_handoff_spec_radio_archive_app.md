# Frontend Handoff Specification: Radio Archive App ("The Nightfly Sessions")

## 1. Project Overview & Aesthetic Direction
Build a responsive **Broadcast Archive & Audio Player** web application featuring both a **Desktop** (macOS-style app shell with sidebar, main content, and bottom player bar) and a **Mobile** (full-screen Now Playing modal/view) experience.

* **Theme:** Retro-futuristic analog audio meets modern dark-mode UI (inspired by Spotify/Apple Music mixed with vintage 1990s FM radio receivers, cassette tapes, and warm analog VU meters).
* **Key Visual Signatures:**
  * **Tactile Analog Elements:** A horizontal "Radio Tuner" timeline scrubber (1989–2011) with a glowing amber needle, warm backlit analog VU meters with physical-looking needles, and skeuomorphic cassette tape artwork.
  * **Surfaces:** Deep matte charcoal backgrounds with subtle elevated dark gray cards and crisp 1px borders (`rgba(255, 255, 255, 0.08)`).
  * **Accents:** Warm amber/gold for the tuner needle, muted crimson for the "ON AIR" live indicator pill, and cream/parchment tones inside the VU meters and cassette artwork.

---

## 2. Design Tokens

### Color Palette
| Token Name | Hex / RGBA | Usage |
| :--- | :--- | :--- |
| `--bg-app` | `#121212` | Primary app background (main content area, mobile canvas) |
| `--bg-sidebar` | `#181818` | Desktop left navigation sidebar & bottom player bar |
| `--bg-card` | `#1E1E1E` | Elevated cards (Now Playing hero card, Tuner housing) |
| `--bg-card-hover` | `#2A2A2A` | Hovered track row, active nav item background |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Dividers, card borders, tuner bezel |
| `--text-primary` | `#F5F5F5` | Headings, active track titles, timestamps |
| `--text-secondary` | `#9CA3AF` | Metadata, inactive nav items, table headers |
| `--text-muted` | `#6B7280` | Track numbers, tertiary captions |
| `--accent-amber` | `#F59E0B` | Radio tuner glowing needle, active year indicator |
| `--accent-amber-glow` | `rgba(245, 158, 11, 0.4)` | Drop shadow/glow for tuner needle |
| `--accent-on-air-bg` | `#7F1D1D` | Background for the "ON AIR" badge |
| `--accent-on-air-text` | `#FCA5A5` | Text/dot color for the "ON AIR" badge |
| `--vu-cream` | `#EDE4D0` | Analog VU meter dial face & cassette label base |

### Typography
* **Primary Sans-Serif:** `Inter`, system-ui, sans-serif (UI chrome, tracklist, titles).
* **Monospace (Numeric/Data):** `JetBrains Mono` or `tabular-nums` utility (timestamps `01:24:40 / 02:30:00`, track numbers `01.`, tuner years `1989–2011`).
* **Hierarchy:**
  * Page Title: `28px`, Bold (`700`), Uppercase, tracking-wide (`THE NIGHTFLY SESSIONS`).
  * Hero Card Title: `22px`, SemiBold (`600`).
  * Section / Table Headers: `12px`, Medium (`500`), secondary color.
  * Body / Track Rows: `14px`, Regular (`400`).

---

## 3. Layout Architecture

### A. Desktop Layout (`>= 1024px`)
A fixed-viewport (`h-screen overflow-hidden`) CSS Grid / Flex shell divided into 3 regions:
1. **Left Sidebar (`w-[240px]` fixed, `--bg-sidebar`):**
   * **Optional macOS Window Controls:** Top-left red/yellow/green dots (if framing as a desktop app window).
   * **DJ Profile Header:** Circular avatar (`40px`) + Name (`DJ MARCUS VANCE`, uppercase, bold) + Pill badge (`• ON AIR` in crimson).
   * **Search Input:** Dark recessed input (`bg-[#121212]`) with magnifying glass icon and placeholder `"Search broadcasts..."`.
   * **Navigation Menu:**
     * `Now Playing` *(Active state: pill background `--bg-card-hover`, white text, music note icon)*
     * `All Broadcasts` *(Radio tower icon)*
     * `Stations & Tapes` *(Cassette icon)*
     * `Tuning by Era (1989–2011)` *(Clock/dial icon)*
     * `About / DJ Bio` *(Info icon)*
     * `Saved Shows` *(Bookmark icon)*
2. **Main Content Area (`flex-1 overflow-y-auto`, `--bg-app`, padding `24px 32px`):**
   * **Breadcrumb:** `Broadcast Archive > 1997 Metro FM` (`12px`, muted).
   * **Header Row:**
     * Left: Main Title (`THE NIGHTFLY SESSIONS`) + Subtitle (`DJ Marcus Vance · Live Mix & Call-ins · Oct 14, 1997`).
     * Right: Single mini **Analog VU Meter** widget (`~72px × 44px`).
   * **Analog Era Tuner (Timeline Scrubber):** Full-width dark recessed card containing vertical tick marks representing years from `1989` to `2011` (major labels: `1989`, `1992`, `1995`, `1998`, `2001`, `2005`, `2008`, `2011`). Includes a draggable/interactive glowing vertical amber needle positioned over the active year/date. Centered caption below: `OCTOBER 14, 1997 · METRO FM 104.5`.
   * **Hero "Now Playing" Card:** Elevated rounded card (`rounded-xl`, `bg-[#1E1E1E]`, `p-5`, border).
     * Left: Square cassette tape artwork (`96px × 96px` rounded-lg).
     * Center: Show title, large live timestamp (`01:24:40 / 02:30:00`), metadata subtitle, and 2-line show description.
     * Right: Dual side-by-side **Analog VU Meters** (Left / Right stereo channels) with animated needles.
   * **Broadcast Log / Tracklist Table:**
     * Columns: `#` (right-aligned/fixed width), `Title`, `Broadcast Date`, `Station`, `Duration`.
     * Active/Playing Row (`03. The Nightfly Live Mix (Current Segment)`): Highlighted with subtle row background (`bg-[#252525]`) and a crisp white/amber `2px` left accent border.
3. **Bottom Audio Player Bar (`h-[84px]` fixed, `--bg-sidebar`, top border):**
   * **Left (`w-1/4`):** Mini cassette thumbnail (`48px`), Title (`Nightfly Sessions`), Artist (`DJ Marcus Vance`), Heart/Favorite toggle icon.
   * **Center (`w-2/4`):**
     * Top row: Transport controls (Shuffle, Previous, circular white Play/Pause button, Next, Repeat).
     * Bottom row: Progress scrubber bar (`01:24:40` — slider — `02:30:00`).
   * **Right (`w-1/4`):** Volume mute icon + slider, AirPlay/Cast icon, Headphones/Monitor icon, Queue list icon, Fullscreen expand icon.

### B. Mobile Layout (`< 768px`)
Transforms into a clean, single-column full-screen **Now Playing** view (`h-[100dvh] flex flex-col justify-between`):
1. **Top App Bar:** Down-chevron (minimize/collapse button) on left, centered stacked label (`NOW PLAYING` muted / `RADIO ARCHIVE` bold), and `• ON AIR` pill badge on right.
2. **Hero Cassette Artwork:** Large centered square card (`aspect-square w-full max-w-[320px]`) displaying a detailed skeuomorphic cassette tape label (`METRO FM 104.5`, `THE NIGHTFLY SESSIONS · OCT 1997`).
3. **Compact Analog Tuner Strip:** Directly beneath the artwork, a condensed horizontal dial showing ticks from `'92` to `'08` with the glowing amber needle pinned at `'97`.
4. **Track Info & Actions:** Show title (`The Nightfly Sessions (Oct 14, 1997)`) and DJ/Station subtitle on the left; Heart (Like) and Download icons on the right.
5. **Scrubber & Controls:** Full-width progress bar with timestamps (`01:24:40` / `02:30:00`), followed by spacious transport buttons (large `56px` circular white Play/Pause button).
6. **Bottom Utility Row:** Volume slider with headphones icon and queue button.
7. **Collapsible Drawer Handle:** Pinned bottom bar reading `Up Next / Broadcast Log` with an upward chevron to expand the tracklist.

---

## 4. Custom Component Specifications

### 1. Analog VU Meter (`<VUMeter />`)
* **Visuals:** Beveled dark outer frame, warm cream/parchment inner SVG canvas (`--vu-cream`) with a subtle radial vignette simulating a warm incandescent backlight.
* **Dial Scale:** Arc scale from `-20` to `+3` dB (black ticks up to `0`, red zone from `0` to `+3`), centered `"VU"` serif text.
* **Animation:** An SVG `<line>` needle anchored at the bottom center. When audio is **playing**, smoothly animate the needle angle between `-35deg` and `+20deg` using spring physics or damped `requestAnimationFrame`/CSS transitions to simulate real stereo audio levels. When **paused**, rest the needle gently at `-45deg`.

### 2. Analog Era Tuner (`<EraTuner />`)
* **Visuals:** Dark horizontal rail with repeating SVG/CSS vertical ruler ticks (tall ticks for labeled years, short ticks for intermediate quarters/months).
* **Needle:** A `2px` wide vertical bar in `--accent-amber` with a soft vertical box-shadow glow (`0 0 12px var(--accent-amber-glow)`).
* **Interactivity:** Allow users to click or drag across the dial (or use left/right arrow keys) to scrub between broadcast years (`1989–2011`), updating the active date label and filtering/switching the displayed show.

### 3. Cassette Tape Artwork (`<CassetteArt />`)
* Can be rendered as a crisp HTML/CSS skeuomorphic component so the title/date dynamically updates for each broadcast:
  * Outer cream/beige cassette casing (`rounded-md`).
  * Horizontal orange/rust/brown retro stripe band across the center.
  * Bold uppercase station text (`METRO FM 104.5`).
  * Two dark circular tape reels with white teeth icons inside a translucent dark center window.

---

## 5. Sample Seed Data (JSON)
Use the following realistic data to populate the initial state:

```json
{
  "dj": {
    "name": "DJ Marcus Vance",
    "isOnAir": true,
    "avatarUrl": "https://api.dicebear.com/9.x/avataaars/svg?seed=Marcus"
  },
  "currentShow": {
    "id": "show-1997-10-14",
    "title": "The Nightfly Sessions",
    "station": "Metro FM 104.5",
    "date": "Oct 14, 1997",
    "year": 1997.8,
    "subtitle": "DJ Marcus Vance · Live Mix & Call-ins · Oct 14, 1997",
    "description": "Late-night analog broadcast featuring rare new wave imports, live Brooklyn listener call-ins, and uninterrupted reel-to-reel club transitions.",
    "elapsedSeconds": 5080,
    "totalSeconds": 9000,
    "tracks": [
      { "index": "01.", "title": "Station ID & Intro · DJ Marcus Vance", "date": "Oct 14, 1997", "station": "Metro FM", "duration": "02:15", "isCurrent": false },
      { "index": "02.", "title": "New Wave Set: The Clash, New Order", "date": "Oct 14, 1997", "station": "Metro FM", "duration": "24:30", "isCurrent": false },
      { "index": "03.", "title": "The Nightfly Live Mix (Current Segment)", "date": "Oct 14, 1997", "station": "Metro FM", "duration": "32:45", "isCurrent": true },
      { "index": "04.", "title": "Caller Request: Sarah from Brooklyn", "date": "Oct 14, 1997", "station": "Metro FM", "duration": "05:10", "isCurrent": false },
      { "index": "05.", "title": "Synth-Pop & Club Beat Transition", "date": "Oct 14, 1997", "station": "Metro FM", "duration": "18:20", "isCurrent": false }
    ]
  }
}
```

---

## 6. Recommended Implementation Notes
* **Interactive State to Implement:**
  * Play/Pause toggle (drives elapsed timer increment **and** VU meter needle animation).
  * Clickable track rows (updates active highlight and resets/jumps timestamp).
  * Interactive Era Tuner scrubbing (updates selected year/needle position).
  * Working progress scrubber & volume slider.
  * Responsive toggle or automatic CSS media query switching between Desktop shell and Mobile Now Playing view, plus expandable `"Up Next / Broadcast Log"` sheet on mobile.
