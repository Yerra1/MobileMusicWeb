# Music Player — Figma implementation plan

Source design: [Music Player in Figma](https://www.figma.com/design/fgrktYXiBMcdIG4g2hGaLw/Music-Player?node-id=0-1)

## Current repository

The repository is a lightweight static web app (HTML, CSS and vanilla JavaScript), not a React/Vite project. Existing pages include Home, Library, Now Playing and Search. The current implementation uses CSS-generated placeholder artwork and sample track metadata.

**Implementation decision:** keep the existing stack for the first iteration. This avoids an unnecessary migration and lets us improve the current app incrementally. Revisit React/TypeScript only if the app grows enough to justify it.

## Figma observations

### Home screen
- Mobile frame: 390 px wide, long vertically scrolling layout.
- Dark burgundy-to-black background.
- Compact search field and circular profile action at the top.
- Three horizontal artwork shelves: “HITS”, “New for you” and “Friend are listening”.
- Large editorial “RAP LIFE” banner.
- Vertical track list with cover art, title, artist, duration and overflow action.
- Floating translucent bottom navigation with four destinations: Home, Music, Favorites and Search.

### Analytics
- A separate mobile frame named “Analytic” is present in the design file (390 × 844 px).
- Inspect its full contents before implementing its charts, labels or metrics. Do not invent metric definitions or values.

## Delivery phases

### Phase 1 — Home screen fidelity
1. Match the page background, spacing, typography and mobile frame proportions.
2. Rebuild the three horizontal shelves using reusable track/album card markup.
3. Add the RAP LIFE banner and vertically stacked track list.
4. Match the four-item floating bottom navigation.
5. Preserve responsive behavior on narrow and wide screens.

Acceptance: at 390 px viewport width, the order and visual hierarchy of the Home sections match the Figma frame; horizontal shelves scroll independently; navigation links remain usable.

### Phase 2 — Shared music components
1. Consolidate track metadata into one data source.
2. Reuse artwork, track-row and player controls across pages.
3. Add a persistent mini-player only if it is present in the remaining Figma screens.
4. Add accessible labels, keyboard focus states and reduced-motion handling.

### Phase 3 — Library, Search and Favorites
1. Compare each page against its Figma frame before changing its markup.
2. Implement search filtering and favorites persistence.
3. Keep empty states and no-result states consistent with the design.

### Phase 4 — Analytics
1. Inspect the Analytics frame and capture exact labels and chart types.
2. Implement only metrics supported by the design/data model.
3. Add responsive chart behavior and accessible textual summaries.

### Phase 5 — Audio behavior and QA
1. Connect play/pause, seeking, previous/next and duration to actual audio sources.
2. Test navigation, local persistence and mobile browser behavior.
3. Check layout at 390 px and desktop widths; verify no horizontal page overflow.

## Current known gaps

- Artwork in the current repository is generated with gradients; it does not yet use the original Figma artwork.
- The current player toggles a visual play state but is not connected to actual audio playback.
- The current bottom navigation labels differ from the Home design.
- Favorites and Analytics need a screen-by-screen Figma review before implementation.

## Working branch

Initial implementation work is tracked on `figma-home-redesign`. Keep changes incremental and compare each finished screen with its Figma frame.
