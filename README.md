# A Little World for Liza ♡

An interactive, mobile-first 24th birthday experience built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Motion**, **GSAP**, **Lucide React**, and **Canvas Confetti**.

Designed as a seven-chapter digital birthday gift:

1. **The Gift Box** — A floating 3D-animated gift box surrounded by tulip petals and glowing stars; tap to untie the ribbon, open the lid, and release sparkles and confetti.
2. **The Birthday Cake** — An illustrated two-tier pastel cake topped with `"24"` and animated candle flames. Blowing out the candles triggers a wind gust, flame extinguish, smoke wisps, confetti, and the birthday music.
3. **Liza's Tulip Garden** — A full-screen pastel sunset meadow with custom swaying SVG tulips (`Pink`, `Purple`, `White`, `Red`), each revealing a personal message when tapped.
4. **The BGMI Birthday Airdrop** — A dark tactical supply-drop scene with a live sector radar, descending parachute crate, landing impact shake, golden `"LEVEL 24 UNLOCKED!"` reward card, and celebratory claim flow.
5. **A Little Poetry For You** — Three personalized poems presented one at a time on ruled ivory parchment with staggered line reveals.
6. **The Personal Letter** — A wax-sealed envelope that opens in 3D to slide out and unfold a handwritten birthday letter.
7. **The Final Birthday Reveal** — A dusk tulip horizon with glowing fireflies, falling petals, and a `"REPLAY THE MAGIC ♡"` reset button.

---

## Project Structure

```text
src/
├── app/
│   ├── fonts/               # Self-hosted woff2 fonts (Cormorant Garamond, Plus Jakarta Sans, Caveat, JetBrains Mono)
│   ├── globals.css          # Theme tokens, glassmorphism, 3D helpers, reduced-motion styles
│   ├── layout.tsx           # Self-hosted next/font/local setup, icons & OpenGraph metadata
│   └── page.tsx             # Entry page rendering ExperienceOrchestrator
├── components/
│   ├── BGMIAirdrop.tsx      # Scene 4 tactical airdrop & reward card
│   ├── BirthdayCake.tsx     # Scene 2 cake, wind animation & celebration reveal
│   ├── Candle.tsx           # Animated flame, wind bend & smoke wisp particles
│   ├── ConfettiEffect.tsx   # Reusable canvas-confetti presets
│   ├── CursorGlow.tsx       # Subtle pointer glow on desktop devices
│   ├── EnvelopeLetter.tsx   # Scene 6 3D envelope & unfolding handwritten letter
│   ├── ExperienceOrchestrator.tsx # Scene progression, lazy loading & header HUD
│   ├── FinalBirthdayScene.tsx     # Scene 7 sunset tulip finale & replay control
│   ├── FloatingParticles.tsx      # Hydrated petals, twinkling stars & fireflies
│   ├── GiftBox.tsx          # Scene 1 3D gift box, ribbon untie & lid reveal
│   ├── LootCrate.tsx        # GSAP parachute drop & opening supply crate
│   ├── MusicController.tsx  # Persistent play/pause & mute/unmute controls
│   ├── PoetrySection.tsx    # Scene 5 staggered poetry reader
│   ├── TulipFlower.tsx      # Custom SVG botanical tulip component
│   └── TulipGarden.tsx      # Scene 3 interactive tulip meadow
├── config/
│   └── birthday.ts          # Central configuration for all text, poems, letter & audio paths
└── lib/
    └── soundEngine.ts       # Audio manager (MP3 playback + Web Audio API music-box & SFX)
public/
└── audio/
    └── happy-birthday.mp3   # Local birthday music file (placeholder included; replace with your track)
```

---

## Local Development

### Prerequisites

- **Node.js 20+** (recommended: `20.19.4` or newer LTS)
- **npm 10+**

### Steps

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser (or test mobile viewports using browser DevTools).

---

## Production Build & Local Preview

Verify TypeScript types and create an optimized production build:

```bash
npx tsc --noEmit
npm run build
```

Run the production server locally:

```bash
npm run start
```

---

## Audio Assets Setup

The app includes a lightweight placeholder file at `public/audio/happy-birthday.mp3` so there are zero missing-asset errors out of the box. When the placeholder is present, the built-in `soundEngine` automatically plays a gentle Web Audio API music-box rendition of *"Happy Birthday"* plus synthesized sound effects (gift shimmer, wind blow, sparkles, crate drop, and paper fold).

### Adding Your Own Royalty-Free Birthday Track

1. Download a royalty-free or properly licensed instrumental MP3 (for example, an acoustic piano, music-box, or lo-fi birthday instrumental from **Pixabay Music**, **Mixkit**, or **FreePD**).
2. Replace `public/audio/happy-birthday.mp3` with your chosen `.mp3` file (keep the exact filename `happy-birthday.mp3`).
3. *(Optional)* You can also add custom sound effects (`ambient.mp3`, `gift-open.mp3`, `sparkle.mp3`, `crate-open.mp3`) inside `public/audio/` and uncomment their paths under `audio` in `src/config/birthday.ts`.

### Browser Autoplay Behavior

- Sound never plays before user interaction.
- Tapping **Blow the candles** starts the music synchronously inside the gesture handler.
- If a browser still blocks playback, an attractive **Play Birthday Music** button appears automatically, alongside persistent play/pause and mute/unmute controls in the top-right corner.

---

## How to Customize Content

All personal details and copy live in a single typed file: [`src/config/birthday.ts`](src/config/birthday.ts).

Open `src/config/birthday.ts` to edit:

- **Name, Creator & Age**: Update `recipientName` (`"Liza"`), `creatorName` (`"Rashi"`), and `age` (`24`), plus `siteTitle`, `siteDescription`, and optional `footerCredit` / `scene7.creatorSignature`.
- **Scene Messages**: Edit `scene1`, `scene2`, `scene3`, `scene4`, `scene5`, `scene6`, and `scene7` strings.
- **Tulip Messages**: Edit the `message`, `label`, `petalHex`, or `accentHex` fields inside `scene3.tulips`.
- **BGMI Airdrop Rewards**: Customize `scene4.rewards` (`value`, `rarity`, `icon`).
- **Poems**: Update titles, subtitles, or `lines` inside `scene5.poems` (or add more poem objects).
- **Personal Letter**: Edit the paragraphs array in `scene6.letterParagraphs`.
- **Audio Paths**: Update `audio.birthdaySong` or add optional SFX paths under `audio`.

After editing `src/config/birthday.ts`, run `npm run build` to verify there are no TypeScript issues.

---

## Deploying to Netlify

This project is pre-configured for Netlify's Next.js App Router runtime via [`netlify.toml`](netlify.toml) (without static export).

### Option A: Deploy via Git (Recommended)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Log in to [Netlify](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Connect your repository. Netlify will automatically read `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Runtime plugin**: `@netlify/plugin-nextjs`
   - **Node version**: `20`
4. Click **Deploy site**. Once finished, share the generated `.netlify.app` URL (or attach a custom domain).

### Option B: Deploy via Netlify CLI

1. Install the Netlify CLI globally (if not already installed):

   ```bash
   npm install -g netlify-cli
   ```

2. Authenticate and initialize:

   ```bash
   netlify login
   netlify init
   ```

3. Build and deploy to production:

   ```bash
   npm run build
   netlify deploy --prod
   ```
