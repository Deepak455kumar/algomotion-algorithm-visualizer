# AlgoMotion Automated Testing Guide

AlgoMotion `v0.1.0` uses a two-layer automated testing strategy combining fast deterministic unit/component tests (**Vitest**) with real-browser end-to-end verification (**Playwright**).

---

## 1. Unit & Playback Integration Tests (Vitest)

Run all unit tests once:

```bash
npm test
```

Run in interactive watch mode:

```bash
npm run test:watch
```

### Coverage Breakdown

1. **`src/test/algorithms.test.js`**
   - Verifies **Bubble Sort**, **Selection Sort**, and **Insertion Sort** across 7 datasets each: random unsorted integers, duplicate values, already sorted arrays, reverse-sorted arrays, all-identical arrays, single-element arrays, and negative/zero integers.
   - Asserts input immutability, deep `Object.freeze` snapshot immutability, monotonic counter progression, multiset preservation at every step, valid pseudocode line references, and ascending final sorted state.
   - Verifies exact operation counts (`O(n)` early exit with `n - 1` comparisons and `0` swaps for Bubble Sort on sorted data; `n(n - 1)/2` comparisons and `0` swaps for Selection Sort on sorted data; exact `shifts` and `0` swaps for Insertion Sort).
   - Verifies header search matching and worst-case `30`-element snapshot generation performance (`< 50ms` per algorithm).

2. **`src/test/arrayInput.test.js`**
   - Verifies random array size bounds (`5` to `30`) and clamping.
   - Verifies custom input validation for valid integers, negative integers, duplicates, single-element arrays, `30`-element upper limit, `31`-element rejection, empty input, double/trailing commas, non-numeric tokens, decimal numbers, and out-of-range values (`< -999` or `> 999`).

3. **`src/test/playback.test.jsx`**
   - Verifies `Step Forward`, `Step Back`, `Play`, `Pause`, `Resume`, `Reset`, `Speed` interval changes, duplicate-play guard, timer cleanup on algorithm switch / array update / unmount, and automatic stop at completion.
   - Verifies DOM synchronization of complexity cards, pseudocode active lines, and custom input form validation.

---

## 2. End-to-End Browser Tests (Playwright)

Build the production bundle and run Playwright against the preview server:

```bash
npm run build
npm run test:e2e
```

### E2E Verification Scenarios (`e2e/algomotion.spec.js`)

1. **Application Startup & Navigation:** Confirms Sorting Laboratory renders 16 default showcase bars with zero `console.error` or uncaught `pageerror` events, confirms *Coming Soon* sidebar items are disabled, and verifies navigation across **Home**, **Learn**, **About**, and **Sorting Lab**.
2. **Full Sorting Execution:** Executes **Bubble Sort**, **Selection Sort**, and **Insertion Sort** to `100%` completion in Chromium on an array containing duplicates and negative numbers (`35, -10, 20, 12, 20`), asserting the final DOM bar order equals `[-10, 12, 20, 20, 35]`.
3. **Interactive Controls & Synchronization:** Tests custom input error handling and valid submission, `Step Forward` / `Step Back` bar and counter restoration, `Play` / `Pause` / `Reset`, Big-O complexity updates across tabs, active pseudocode line highlighting, and random array size generation.
4. **Search & Display Preferences:** Verifies header search navigation for implemented algorithms, honest no-results messaging for unimplemented queries, and live toggling of High-Contrast Palette and Reduced Motion modes.
5. **Responsive Viewports:** Tests `1920×1080`, `1600×900`, `1366×768`, `1024×768`, `768×1024`, `390×844`, and `320×700` to ensure zero horizontal page overflow and verifies mobile drawer navigation at `320×700`.
