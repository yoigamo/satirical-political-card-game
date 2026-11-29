# EXECUTIVE ORDER: The Resolute Desk

A complete, browser-based fictional political satire game built with React, TypeScript, Vite, Tailwind CSS v4, and Motion. No server, API keys, or accounts are required.

## Run

```sh
npm install
npm run dev
```

Create the production build with `npm run build` and serve it with `npm run preview`.

## Play

Balance Voter Base, Markets, Allies, and Press across 18 decisions in three six-turn terms from 2017 through 2028. Every pillar starts at 50; reaching either 0 or 100 produces its own newspaper ending.

- Drag right, press ArrowRight/D, or click the brass outbox to sign.
- Drag left, press ArrowLeft/A, or click the shredder to destroy a dossier.
- The shredder's flush switch enables the alternative disposal method. Certain classified dossiers enable it automatically.
- Hover either decision to preview its combined effects, including active multi-turn memos.
- Use 1/2/3 in showdowns. Attack beats Deflect, Deflect beats Fact-check, and Fact-check beats Attack. First to two wins; ties replay. Enter continues after a round.
- Use P or Escape to pause and M to toggle synthesized audio.
- At Turn 12, repeal the 22nd Amendment to enter Term III, or shred it to retire after Term II.
- Switch EN/FR/ZH at any time. Game state, completed dossiers, front pages, and legacies are stored locally on the current device.

## Structure

- `src/App.tsx`: title screen, desk, HUD, keyboard controls, and game orchestration.
- `src/game/data.ts`: English-first campaign and complete French/Simplified Chinese translations.
- `src/game/engine.ts`: pure campaign resolution, memos, save schemas, and tactical rules.
- `src/game/audio.ts`: synthesized marker, stamp, shredder, flush, and result sounds.
- `src/components/DeskArt.tsx`: tactile desk devices, cutout portraits, signatures, and seals.
- `src/components/Overlays.tsx`: accessible dialogs, showdowns, archive, achievements, and newspapers.
- `src/index.css`: responsive mahogany, leather, paper, newsprint, and propaganda-red visual system.
- `public/images/`: original generated editorial collage artwork.
- `public/fonts/`: locally hosted editorial fonts; runtime does not depend on a font CDN.

## Verify

```sh
npx tsc --noEmit
npx tsx --test tests/game.test.ts
npm run build
```

The browser smoke test requires the development server running in another terminal:

```sh
npx playwright install --with-deps chromium
npx tsx tests/browser.test.ts
```

The browser suite plays full victory, retirement, and collapse campaigns; exercises pointer dragging, keyboard input, showdowns, language switching, archive search, and save restoration; and checks 45 responsive language/turn/width combinations. Screenshots are written to `artifacts/`. Set `TEST_URL` to test a different running server.

This is fictional editorial satire, not a historical simulation. In particular, the uninterrupted second term and the repeal of presidential term limits are deliberately alternate-history game events.
