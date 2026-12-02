# AFTERDARK 🔞

**Party games for the group. Slow-burn stories for after.**

- **Live production:** https://afterdark-blue.vercel.app
- **Source:** https://github.com/Sanskarmetri/afterdark
- **Vercel:** https://vercel.com/metrisanskarwork-1609s-projects/afterdark

Pushes to `main` deploy automatically to production. Other branches create preview deployments.

AFTERDARK is an adults-only entertainment site with two connected sides:

- **After Hours** — five romance experiences, nine complete story routes and 25 endings, with attraction/trust/tension/courage stats, saved choices, relationship histories and relationship-aware endings.
- **Party games** — the original eight playable group games, player management, score tracking and the local game-night hub.

Every romantic character is a fictional adult aged **21+**. The site is for consenting adults aged **18+**. Romance is suggestive, consent-forward and **never explicit**. All portraits are fictional character art, not photos of real people.

> **18+ only.** Entry is self-declared, not verified ID. Prompts are voluntary and skippable. No explicit imagery, dangerous dares, forced physical contact or non-consensual scenarios.

---

## Quick start

```bash
# Node 20+ recommended (production uses Node 22.x)
npm install
npm run dev
```

Open **http://localhost:5173/**.

```bash
npm run build      # TypeScript check + production bundle into dist/
npm run preview    # serve the production build
npm run lint       # TypeScript check only
npm run qa:romance # desktop/mobile gallery, games, profiles, companion QA
npm run qa:stories # all story routes, endings, achievements, privacy QA
npm run qa:time    # live clock, period boundaries, simulation, outfits, lighting, mobile
npm run qa:visual  # original 108-check visual/functional audit
npm run qa:public  # public URL + direct-route verification (set SITE_URL)
```

### Optional AI companion endpoint

The Virtual Companion works fully without any backend or API key using the local personality engine and memory. To route replies through an optional AI service, set:

```bash
VITE_AI_ENDPOINT=https://your-relay.example.com/companion
```

The endpoint receives a `POST` JSON body containing the synthetic character profile, persona name, personality sliders, the last messages and the user message. It must return:

```json
{ "reply": "A short in-character reply" }
```

If the endpoint is absent, slow, fails or returns unsafe content, the local engine answers instead. Keep API keys on your relay, never in `VITE_*` variables. `VITE_AI_ENDPOINT` is compiled into the client.

No environment variables are required for the deployed site as it stands; production uses the local companion engine.

---

## Stack

| Package | Purpose |
| --- | --- |
| React 18 + TypeScript | UI and strict type safety |
| Vite 6 | Dev server and production build |
| Tailwind CSS 3 | Design system and responsive layout |
| Framer Motion | Page, modal and game animations |
| GSAP | Cross-fading 24-hour environment transitions |
| React Router 7 | Client-side routing and direct-route SPA rewrites |
| Three.js + React Three Fiber | Real-time 3D character stages, time-aware light rigs and optional GLB support |
| Lucide React | Iconography |
| Playwright (dev only) | Headless functional, visual and public-route QA |

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Romance-first home page; keeps all party-game sections |
| `/after-hours` | Premium collection hub for five experiences |
| `/after-hours/dating-simulator` | Four selectable routes: Aurora, Sienna, Dorian, Jace |
| `/after-hours/secret-desires` | Mystery romance: *The Velvet Alibi* |
| `/after-hours/fantasy-romance` | Two fantasy routes: Kai and Aurora |
| `/after-hours/virtual-companion` | Chat, personality sliders, memory, 3D stage |
| `/after-hours/midnight-stories` | Two anthology stories |
| `/characters` | Filterable male/female character gallery |
| `/characters/:id` | Full profile, 3D stage, poses, outfits, saves |
| `/library` | Profile dashboard, saves, favourites, achievements, privacy |
| `/games` | Searchable/filterable party-game library |
| `/games/:slug` | Eight original party games |
| `/multiplayer` | Local game-night hub and scoreboard |
| `/how-to-play` | Party-game instructions |
| `/responsible-play` | Safety, consent and data notes |

Deep links are supported by `vercel.json` rewriting unknown paths to `index.html`. Query parameters preserve the selected route/story/character (`?route=`, `?story=`, `?character=`).

---

## Project architecture

```text
src/
├── App.tsx                       # Age gate, lazy routes, global profile dialog
├── main.tsx                      # BrowserRouter + TimeOfDayProvider + ProfileProvider
├── index.css                    # Tailwind layers, tokens and shared utilities
├── components/
│   ├── AgeGate.tsx              # 18+ self-declaration
│   ├── Ambient.tsx              # GSAP world: sun/moon, mist, skyline, stars, neon
│   ├── TimeCockpit.tsx          # Small world clock, real-time/simulation controls, sound
│   ├── Layout.tsx               # Nav, lazy Suspense, footer, scroll reset, cockpit
│   ├── Navbar.tsx               # Desktop/mobile nav + account chip
│   ├── Footer.tsx               # After Hours/party links and safety card
│   ├── ProfileDialog.tsx        # Create/sign in local profile
│   ├── CharacterCard.tsx        # Gallery card + favourite action + period activity
│   ├── StoryPlayer.tsx          # Shared narrative engine and save/privacy UI
│   └── character/
│       ├── CharacterModel.tsx   # Procedural rig + period moods + optional GLB path
│       └── CharacterStage.tsx   # R3F canvas, time-aware lights, dust, pointer stage
├── context/
│   ├── ProfileContext.tsx       # Profiles, hashed PINs, saves, stats, privacy
│   └── TimeOfDayContext.tsx     # Zoned clock, 15s polling, simulation persistence
├── data/
│   ├── characters.ts            # 12 profiled fictional adults (6F/6M), 21+
│   ├── dayCycle.ts              # Four periods: scenes, light rigs, looks, activities
│   ├── afterHours.ts            # Five game metadata entries
│   ├── outfits.ts               # Outfits, unlocks and time-aware styling
│   ├── achievements.ts          # Ten achievements
│   └── stories/                 # Nine typed, branching stories + 25 endings
├── hooks/
│   ├── useGameRound.ts          # Party-game prompt rotation
│   ├── useLocalStorage.ts       # Typed storage helper
│   └── useReducedMotion.ts      # Respects prefers-reduced-motion
├── lib/
│   ├── ambientAudio.ts          # Optional synthesized Web Audio soundscapes
│   └── companion.ts             # Personality engine, moderation, time context, AI bridge
└── pages/
    ├── Home.tsx                 # Romance hero + world-now section + party sections
    ├── AfterHours.tsx           # Collection hub
    ├── Characters.tsx           # Gallery with gender/personality/search filters
    ├── CharacterDetail.tsx      # Full profile, 3D, poses, outfits, saves
    ├── Library.tsx              # Local profile dashboard and privacy controls
    └── games/                   # 8 party games + 5 After Hours experiences
```

### Story data model

Stories live in `src/data/stories/` and share the types in `types.ts`:

- Scenes contain chapter, title, location, body, choices and optional `next`.
- Choices can change `affection`, `trust`, `tension` and `courage`, set flags, require flags and branch to different scene IDs.
- Endings are scenes with an `ending` object (title, note, tone). Each route has 2–3 endings.
- Choices, flags and the last scene are saved locally when progress saving is enabled.
- The Library shows the chosen path, the ending title and completed/in-progress status.

---

## What is implemented

### After Hours romance

- Five premium experiences: Dating Simulator, Secret Desires, Fantasy Romance, Virtual Companion and Midnight Stories.
- Nine complete routes and **25 endings**, each with its own title, closing note and tone.
- Four live relationship stats — attraction, trust, tension and courage — that affect unlocked choices and endings.
- Route memory, choice history, multiple endings, replay and continue.
- Persona display in the story header; endings and achievements saved per local profile.
- `?route=` and `?story=` deep links plus direct-route refresh.
- Consent-first, non-explicit writing. Moderation intercepts explicit, coercive, minor-related and crisis content in the companion.

### Dynamic 24-hour world

- The whole site reads the user's local timezone with a **15-second refresh**, so the environment changes without a reload. If the browser cannot report a timezone, it falls back to **Asia/Kolkata**.
- Four periods: **Morning 05:00–09:00**, **Afternoon 09:00–17:00**, **Evening 17:00–20:00** and **Night 20:00–05:00**.
- The small world-clock cockpit (bottom left) shows local time, weekday, timezone, current period, environment and sound state. It offers **Real time** plus morning/afternoon/evening/night simulation buttons; the chosen mode persists locally.
- Each period drives the page background, scene art, ambient gradients, fog/mist, sun/moon/stars, neon skyline, golden-hour light, R3F ambient/key/fill/rim lights and character behaviour.
- Signature outfits automatically switch per period and gender; a user-selected outfit stays pinned. Characters also change idle movement, breathing, head tilt, smile, blinking and activities.
- Twelve character-specific activity lines across all four periods (for example, a chef at the market at dawn vs. after service at midnight).
- Home, After Hours, Characters, character detail and Virtual Companion all show the current period, environment and activity. The companion's greetings and replies use the period, and the optional AI request includes world context.
- The optional ambient soundscape is synthesized locally with the Web Audio API — no audio files, no network requests — and is **off by default**.

### Character gallery and profiles

- Twelve fictional adults, six women and six men, ages 23–34.
- Gender filters, personality filters, search, favourites, compatibility notes, fashion and personality profiles.
- Full-screen profile view with age, role, city, traits, likes, boundaries, compatibility and story links.
- Real-time 3D stage with eye/head tracking, blinking, breathing, smile on hover, hair sway and seven poses: idle, wave, dance, walk, run, turn and sit.
- Time-aware light rigs, period moods, clothing/hair motion and character-specific activities.
- Five outfit collections per character with achievement-based unlocks; the selected outfit persists per profile, while the signature look follows the world clock.
- `Character.modelUrl` is an optional licensed **GLB/GLTF** avatar path; when present it is loaded with `GLTFLoader`, and the procedural rig remains the fallback.
- Mobile touch support, `prefers-reduced-motion` handling and lazy-loaded 3D chunk.
- Character artwork is editorial-style fictional art in `public/characters/`; scenes are in `public/scenes/`.

### Local profiles and library

- Create/sign in/out of multiple local profiles.
- PINs are hashed with SHA-256 and a per-profile random salt; plain PINs are never stored.
- Favourites, discovered characters, outfit choices, story saves, endings, recent history, choices, message count, achievements and persona settings.
- Privacy toggles for story progress and play history.
- Export downloads a JSON snapshot of the profile plus companion chats/settings, **without** the PIN hash or salt.
- Delete removes the profile, saves and companion chats/settings from this browser.
- Library shows saved routes, endings, achievements, favourites, recently played, persona editor, privacy controls, export and delete.

### Virtual Companion

- All 12 characters available for chat, each with a distinct opening line and character-aware replies.
- Warmth, playfulness and boldness sliders plus romantic/playful/deep modes.
- Memory of recent messages, persisted per profile and character; memory can be disabled to clear stored chat.
- Local reply engine covers greetings, feelings, consent, hobbies, work, travel, art, music, books, food, flirting and more.
- Replies, greetings, outfit answers and "what are you doing" answers use the current period and character activity.
- Optional AI bridge receives the current period, environment and activity, with local fallback, response limits and output moderation.
- 3D stage, time-aware outfit/lighting, pose reactions, character switcher and full-profile link.

### Party games (preserved)

- Eight original playable games: Truth or Dare, Never Have I Ever, Would You Rather, Most Likely To, Spin the Bottle, Couple Challenges, Challenge Generator and Adult Quiz.
- Player management up to 12 players, rotation, scores and per-game state.
- Searchable/filterable game library, game-night hub, room code, copyable link and local scoreboard.
- All original animations, game data and prompt content remain.

---

## State and privacy

All state is local to the browser. There is no server account, database, analytics or tracking in the current deployment.

| Key | Contents |
| --- | --- |
| `ad-age-18plus` | Age confirmation |
| `ad-profiles-v1` | Local profiles, PIN hashes/salts and saves |
| `ad-profile-current-v1` | Signed-in profile ID |
| `ad-companion-chat-v1:<profile>:<character>` | Optional companion chat memory |
| `ad-companion-settings-v1:<profile>:<character>` | Companion sliders/mode/memory |
| `ad-time-mode-v1` | `live` or the selected morning/afternoon/evening/night simulation |
| `ad-ambient-sound-v1` | Optional ambient sound preference (default off) |
| `ad-reduced-motion` | Motion preference for 3D/environment effects |
| `ad-players*`, `ad-room-*`, `ad-*-score` | Original party-game state |

Local profiles are **not secure cloud accounts**. They are suitable for a shared personal browser, not for sensitive data. Anyone with access to the browser profile can inspect `localStorage`; the PIN hash discourages casual access but is not encryption.

If an AI endpoint is configured, only the supplied chat request is sent to it. The local engine sends nothing.

---

## QA

The QA scripts launch headless Chromium and verify real interactions, not just screenshots.

```bash
npm run dev -- --port 5180
AUDIT_URL=http://localhost:5180 npm run qa:romance
AUDIT_URL=http://localhost:5180 npm run qa:stories
AUDIT_URL=http://localhost:5180 npm run qa:time
AUDIT_URL=http://localhost:5180 npm run qa:visual
```

Latest local results:

- **QA romance:** desktop and mobile age gate, home, After Hours, gallery filters, 3D canvas, full profile, profile creation, favourites, four Dating routes, story choices, all five game pages, companion reply/memory/reload, memory toggle, library, JSON export privacy and profile deletion.
- **QA stories:** direct-route refresh for all nine routes, every route played to an ending, 9 endings tracked, completed count not inflated on replay, achievements, 10-message companion bond, outfit unlock/persistence, collector achievement and save-disabled privacy.
- **QA time:** mocked Asia/Kolkata clock at all four period boundaries (04:59, 05:00, 08:59, 09:00, 16:59, 17:00, 19:59, 20:00), automatic afternoon→night transition without refresh, all four simulation modes across the ambient world/cockpit/home badge, gallery card activities, night→morning stage and outfit changes, simulation persistence after reload, evening companion activity replies, and mobile cockpit fit/overflow.
- **Visual audit:** original 108 desktop/mobile checks remain available and passing.
- **Production build:** `tsc -b && vite build` passes.
- **Dependencies:** `npm audit --omit=dev` reports 0 vulnerabilities.

Production verification after deployment:

```bash
SITE_URL=https://afterdark-blue.vercel.app npm run qa:public
```

---

## Deployment and updates

The project is a standard Vite SPA on Vercel.

1. Edit the relevant file in `src/data/` or `src/pages/`.
2. Run `npm run lint && npm run build`.
3. Run the QA scripts against a local dev/preview server.
4. Commit and push `main`.

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

Vercel builds with:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Node: **22.x**
- SPA rewrite: all paths → `/index.html`
- Long-lived immutable caching for `/images`, `/characters`, `/scenes` and `/assets`

To configure the optional AI endpoint, add `VITE_AI_ENDPOINT` in **Vercel → Project → Settings → Environment Variables**, then redeploy. Never commit `.env.local` or API keys.

---

## Images and licensing

Party photography is from [Unsplash](https://unsplash.com/license) and stored locally in `public/images/`. Character portraits and scene images are fictional editorial-style assets stored in `public/characters/` and `public/scenes/`; characters are fictional adults aged 21+ and are not real people. All game text, story branches, gradients, icons and the logo are original work.

---

## Known limitations

- **Local profiles, not cloud accounts.** Data does not sync across devices and is lost if browser storage is cleared.
- **No real online multiplayer.** The room code is a local/shared-screen tool; there is no websocket backend.
- **3D ships as a procedural rig** because no licensed Mixamo/GLB character pack is bundled. `Character.modelUrl` supports a licensed GLB/GLTF avatar and falls back to the procedural rig automatically, so real assets can be dropped in later without changing the stage.
- **The 3D chunk is large** (~897 KB minified / ~240 KB gzip, lazy-loaded only on character pages). It is cached separately so the base site stays fast.
- **AI is optional and unconfigured** in the current production deployment. Without `VITE_AI_ENDPOINT`, the local companion engine is used.
- **Ambient audio is synthesized, not recorded.** It is optional, starts only after a user gesture and is off by default.
- Google Fonts load remotely; system fallbacks apply offline.
- Age verification is self-declared and is not ID verification.
- No payments, cross-device leaderboards, real weather feed or server-side content moderation.

## Safety

Every party game includes Next, Skip and Restart. Romance choices are voluntary and skippable, and the companion refuses explicit, coercive, minor-related and crisis content. Fictional characters are adults aged 21+. The intended audience is consenting adults aged 18+. If you are in crisis, contact local emergency services or a crisis line; the companion is not a crisis service.
