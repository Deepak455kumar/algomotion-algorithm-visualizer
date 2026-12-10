# AlgoMotion Design & Architecture Specification

## 1. Visual Direction

AlgoMotion `v0.1.0` implements the approved colorful educational interface reference (`docs/design-reference.png`), combining:

- **Palette:** Soft lavender, pink, and warm peach gradients paired with deep indigo typography (`#1e1548`), royal purple active pills (`#5a0eeb` → `#8726f5`), coral-orange headlines (`#e14b17` → `#f97316`), golden-amber active highlights, and emerald-green sorted states.
- **Light Glassmorphism:** Frosted translucent containers (`backdrop-filter: blur(16px)`) with crisp white borders and subtle purple ambient shadows.
- **Custom Vector Artwork:** Custom SVG gradient `"A"` brand mark in the header and a custom stacked-books + code-laptop educational SVG illustration anchored in the sidebar.

---

## 2. Bar State Encoding & Accessibility

To ensure visualization states are never communicated through color alone (WCAG 2.2 AA):

| State | Visual Color | Non-Color Marker & ARIA |
| :--- | :--- | :--- |
| **Unsorted** | Cyan-to-royal-blue gradient | Baseline fill + `aria-label="Index i: value v, Unsorted"` |
| **Comparing (Primary)** | Golden-amber gradient | White glow ring + `CMP` badge + ARIA state |
| **Comparing (Secondary)** | Coral-red gradient | White glow ring + `CMP2` badge + ARIA state |
| **Swapped / Shifted** | Vibrant orange-rose gradient | White glow ring + `SWP` / `SHF` badge + ARIA state |
| **Selected / Key / Min** | Rich violet-purple gradient | White glow ring + `SEL` badge + Held-Key banner (Insertion Sort) |
| **Sorted** | Emerald green gradient | Checkmark `✓` marker + ARIA state |

Additional accessibility features include:
- `aria-live="polite"` step announcements inside **Inside this step**.
- Visible `:focus-visible` keyboard focus indicators across all buttons, tabs, inputs, and sliders.
- Automatic OS `prefers-reduced-motion` detection plus an interactive **Reduced Motion** toggle and **High-Contrast Palette** toggle in the header Display Preferences menu.

---

## 3. Deterministic Snapshot Engine

Instead of mutating React state inside asynchronous animation callbacks, each algorithm run produces a frozen array of immutable step snapshots (`Object.freeze`):

1. **Zero Drift on Scrubbing:** `Step Back` (`index - 1`), `Step Forward` (`index + 1`), and `Reset` (`index = 0`) are pure `O(1)` index lookups into `steps[]`.
2. **Single-Interval Playback Lifecycle:** `useSortingLab` manages playback through one `useEffect` interval cleaned up via `window.clearInterval`. Changing algorithms, generating random arrays, submitting custom arrays, adjusting speed, reaching completion, or unmounting immediately clears the active interval so stale timers can never mutate state.
3. **Bidirectional Axis Scaling:** When all values are non-negative, bars grow upward from a bottom `0` baseline. When custom input includes negative integers, `VisualizationPanel` computes proportional positive and negative axis regions around a highlighted `0` baseline.

---

## 4. Responsive Layout Breakpoints

- **Desktop (`1920×1080`, `1600×900`, `1366×768`):** Persistent left sidebar, two-column middle workspace (Visualization Panel + Inside This Step), full-width Playback Toolbar, and two-column bottom grid (Algorithm Complexity + Synchronized Pseudocode).
- **Tablet (`1024×768`, `768×1024`):** Middle and bottom panels stack cleanly into full-width single columns; below `960px`, the sidebar converts into a slide-over drawer with backdrop dismissal.
- **Mobile (`390×844`, `320×700`):** Compact header search and controls, touch-friendly `40px+` buttons, adaptive bar typography, horizontally scrollable pseudocode container (`overflow-x: auto`), and zero page-level horizontal overflow.
