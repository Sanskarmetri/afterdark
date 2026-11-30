# AFTERDARK 🔞

An adults-only party-games website. **Good friends. Bad decisions. Great stories.**

**Live production:** https://afterdark-blue.vercel.app  
**Source:** https://github.com/Sanskarmetri/afterdark

Pushes to `main` deploy automatically to production via Vercel; other branches get preview deployments.

AFTERDARK is a premium, fully client-side game night experience with eight original playable games, a self-declared 18+ age gate, local player management, score tracking and a shared local room hub.

> **18+ only.** Entry is a self-declaration, not verified ID. All prompts are voluntary, skippable and designed to respect personal boundaries. No explicit imagery, dangerous dares or forced physical contact.

---

## Quick start

```bash
# Node 20+ recommended
npm install
npm run dev
```

Open **http://localhost:5173/**.

Other commands:

```bash
npm run build     # type-check + production bundle into dist/
npm run preview   # serve the production build
npm run lint      # TypeScript check only
```

No environment variables, API keys or backend services are required.

---

## Dependencies

| Package | Purpose |
| --- | --- |
| React 18 + TypeScript | UI and type safety |
| Vite 6 | Dev server and production build |
| Tailwind CSS 3 | Design system and responsive layout |
| Framer Motion | Page/element transitions and game animations |
| Lucide React | Iconography |
| React Router 7 | Client-side routing |
| Playwright (dev only) | Headless QA checks (`node scripts/qa.mjs`, `node scripts/qa-deep.mjs`) |

---

## Project architecture

```
src/
├── App.tsx                  # Age gate + route table
├── main.tsx                 # React root + BrowserRouter
├── index.css                # Tailwind layers and custom design tokens
├── components/
│   ├── AgeGate.tsx          # 18+ self-declaration / clear exit
│   ├── Ambient.tsx          # Ambient gradient + grid background
│   ├── Footer.tsx           # Navigation and responsible-play notice
│   ├── GameShell.tsx        # Shared game layout, settings, controls, stats
│   ├── Layout.tsx           # Nav + outlet + footer + scroll reset
│   ├── Navbar.tsx           # Desktop/mobile navigation + logo
│   └── PlayerManager.tsx    # Add/remove/select players
├── hooks/
│   ├── useGameRound.ts      # Random non-repeating prompt engine + player state
│   └── useLocalStorage.ts   # Typed persistence helper
├── data/
│   ├── games.ts             # Game metadata and difficulty levels
│   └── content.ts           # 290+ original prompts, quizzes and choices
└── pages/
    ├── Home.tsx             # Hero, featured games, categories, trending, FAQ
    ├── Games.tsx            # Searchable, filterable game library
    ├── Multiplayer.tsx      # Local room code + shared scoreboard
    ├── HowToPlay.tsx
    ├── ResponsiblePlay.tsx
    └── games/               # Eight game implementations
```

### Design system

- Deep black `#08060d`, dark plum gradients, neon pink `#ff3d9a`, electric violet `#9b5cf6`, gold `#e8c47a`.
- Deliberate mix of glass surfaces, inset/raised neumorphic controls, full-bleed photography, editorial typography, bold display type and bespoke CSS game artwork.
- Space Grotesk / DM Sans / Playfair Display from Google Fonts with system fallbacks.
- Responsive from 360px phones to large desktop displays; reduced-motion support.

### State model

All state is local and persisted in `localStorage`:

- `ad-age-18plus` — age confirmation
- `ad-players*` — per-game player lists
- `ad-*-category`, `ad-*-intensity` — game preferences
- `ad-*-score`, `ad-nhie-fingers`, `ad-mlt-votes`, `ad-wyr-votes` — game progress
- `ad-room-code`, `ad-room-players` — game night hub

`useGameRound` filters the prompt pool by category and intensity, falls back to the category pool if a combination has no exact matches, avoids recent repeats and always returns a prompt.

---

## Implemented features

- **Age gate** with two explicit choices, disclaimer, persistence and a clear exit path.
- **Homepage** with photographic hero, animated CTA, featured games, full collection, trending list, how-to-play steps, multiplayer section, FAQ accordion and footer.
- **Game library** with search and vibe filters plus a "Surprise me" randomiser.
- **Eight working games**, each with its own interface, instructions, category selector, difficulty selector, random prompt generation, Next, Skip and Restart:
  1. **Truth or Dare** — Truth/Dare mode, five categories, per-player rotation, completed counter.
  2. **Never Have I Ever** — five categories, per-player "fingers lost" scoreboard.
  3. **Would You Rather** — four categories, A/B voting, room tally.
  4. **Most Likely To** — crowd voting, crown totals, player leaderboard.
  5. **Spin the Bottle** — animated 4-second spin, random player selection, Truth/Dare outcome.
  6. **Couple Challenges** — relationship quiz, compatibility test, romantic questions and partner challenges.
  7. **Random Challenge Generator** — six categories, instant safe challenges.
  8. **Adult Quiz** — party personality archetype quiz and compatibility quiz with result screens.
- **Player management** everywhere it applies: add up to 12 players, remove, select current player, rotation.
- **Game Night hub** — editable room code, copyable code/link, local player scoreboard with +/- points, links to all games.
- **Responsive mobile navigation**, hover states, empty states, loading-safe prompt rendering, keyboard focus styles.
- **No tracking, accounts or server calls.**

---

## Images and licensing

Photography is sourced from [Unsplash](https://unsplash.com/license) (free to use under the Unsplash License), downloaded and optimised into `public/images/` so the site works offline and does not depend on remote hotspots. All game artwork, gradients, icons and the logo are original CSS/SVG work. Game text is original.

---

## Known limitations

- **Not real online multiplayer.** The room code and links work within the same browser/device or via a shared screen. There is no websocket server and no cross-device sync. This is stated clearly in the UI.
- Age verification is **self-declared** and stored locally; it is not an ID check and can be cleared from the footer or Safety page.
- Progress saved in `localStorage` is browser-specific and is cleared if browser storage is cleared.
- Quiz results are intentionally playful and unscientific.
- No audio, accounts, leaderboards across devices or payments.
- Google Fonts are loaded remotely; without a network connection the site falls back to system fonts.

---

## Safety notes

Every game includes Skip and Restart. No challenge requires physical contact, alcohol, nudity, explicit sexual acts or dangerous behaviour. Prompts can be filtered to a gentler intensity at any time. The intended audience is consenting adults aged 18+.
