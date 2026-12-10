# AlgoMotion — Interactive Data Structures & Algorithms Visualizer

**Release:** `AlgoMotion v0.1.0 — Sorting Laboratory MVP`

AlgoMotion is an interactive, browser-local computer science education tool that visualizes real sorting algorithm execution through deterministic step-by-step animations, live operation counters, Big-O complexity breakdowns, and synchronized pseudocode highlighting.

![AlgoMotion Approved Design Reference](./docs/design-reference.png)

---

## Overview

Understanding sorting algorithms requires seeing *why* comparisons, swaps, minimum updates, and element shifts happen at each iteration. Rather than playing pre-scripted or approximate animations, AlgoMotion executes genuine sorting algorithms in memory and records immutable snapshots at every atomic operation so learners can play, pause, scrub speed, step forward, or step backward without state drift.

---

## Features in v0.1.0

- **Three Genuine Sorting Implementations:**
  - **Bubble Sort** (optimized with early-pass termination when zero swaps occur).
  - **Selection Sort** (standard in-place minimum scan and swap).
  - **Insertion Sort** (standard in-place key extraction, right-shifting, and insertion).
- **Deterministic Step Engine:** Step Forward (+1 operation), Step Back (-1 operation), Play, Pause, Reset, and adjustable playback speed (`0.5x` to `3x`).
- **Animated Visualization Panel:** Color-coded and marker-badged vertical bar chart supporting positive, zero, duplicate, and negative integers (`-999` to `999`) with an accessible legend.
- **Inside This Step Panel:** Live operation headline, plain-English educational explanation referencing real array values and indices, cumulative comparison/swap/shift counters, step fraction, and progress bar.
- **Synchronized Pseudocode:** Highlights the active pseudocode statement corresponding to every comparison, swap, shift, minimum update, or completion event.
- **Algorithm Complexity Card:** Displays summary time/space badges alongside Best, Average, and Worst-case complexity matched to each implementation.
- **Random & Validated Custom Arrays:** Generate random integer arrays (`5` to `30` elements) or enter custom comma-separated integer lists (`1` to `30` elements) with strict validation and quick educational presets.
- **Functional Header Search & Display Preferences:** Search available algorithms by name or concept, and toggle High-Contrast Palette or Reduced Motion live.
- **Educational Study Views:** Dedicated **Home**, **Learn** (concise CS study guide with worked examples, strengths, and limitations), and **About** views, while upcoming modules (**Search Lab**, **Pathfinding Lab**, **Data Structures**, **Practice**) are transparently marked *Coming Soon*.

---

## Technology Stack

- **UI Framework:** React 18 (functional components & hooks)
- **Build Tool:** Vite 6
- **Language & Styling:** JavaScript (ES Modules) + custom modular CSS
- **Icons:** Lucide React
- **Unit & Integration Testing:** Vitest + React Testing Library (`jsdom`)
- **End-to-End Browser Testing:** Playwright (Chromium)

---

## Installation & Local Setup

### Prerequisites

- Node.js `18+` (tested on Node `24.x`)
- npm `9+`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run unit and playback tests (Vitest)
npm test

# 4. Build static production bundle
npm run build

# 5. Run browser end-to-end tests (Playwright)
npm run test:e2e
```

---

## Usage Guide

1. **Choose an Algorithm:** Click **Bubble Sort**, **Selection Sort**, or **Insertion Sort** at the top of the Sorting Laboratory visualization card (or use the top header search bar).
2. **Step or Animate:**
   - Click **Play** / **Pause** to run automated playback and adjust **Speed** (`0.5x`–`3x`).
   - Click **Step Forward** or **Step Back** to inspect one exact algorithm event at a time.
   - Click **Reset** to return to the untouched initial array (`Step 0`).
3. **Experiment with Inputs:**
   - Drag the **Size** slider (`5`–`30`) or click **New Array** for a fresh random dataset.
   - Click **Custom Input** to enter comma-separated whole integers (e.g., `64, 28, 93, 12, 76, 39` or `35, -20, 50, -10, 0`) or pick a one-click preset (*Already Sorted*, *Reverse Sorted*, *With Duplicates*, *With Negatives*).
4. **Study Concepts:** Open **Learn** in the sidebar (or click **Interactive Learning Lab**) for worked traces, stability proofs, and trade-offs.

---

## Supported Algorithms & Educational Reference

| Algorithm | Best Time | Average Time | Worst Time | Auxiliary Space | Stable | In-Place | Key Mechanism |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** *(Optimized)* | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes | Yes | Adjacent pairwise comparisons & swaps; stops early if a full pass performs zero swaps. |
| **Selection Sort** | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` | No | Yes | Scans unsorted suffix for minimum (`minIdx`) and performs at most `n - 1` swaps. |
| **Insertion Sort** | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes | Yes | Extracts `key = arr[i]`, shifts strictly larger prefix elements right, and inserts `key`. |

---

## Architecture

- `src/algorithms/`: Pure, deterministic step generators (`bubbleSort.js`, `selectionSort.js`, `insertionSort.js`), deep-freeze snapshot builder (`snapshot.js`), and algorithm metadata/pseudocode catalog (`algorithmCatalog.js`).
- `src/hooks/usePlayback.js`: Single-interval React playback state machine guaranteeing automatic timer cleanup on pause, completion, speed changes, algorithm switches, new array generation, custom input submission, and component unmount.
- `src/utils/arrayInput.js`: Random array generator and strict comma-separated integer parser.
- `src/components/`: Accessible functional React views for Header, Sidebar, Sorting Laboratory, Bar Chart, Step Explanation, Playback Toolbar, Complexity, Pseudocode, Home, Learn, and About.

---

## Known Limitations (v0.1.0)

- **Practical Array Bounds:** Random arrays are bounded to `5–30` elements and custom arrays to `1–30` whole integers in `[-999, 999]` to ensure bar labels remain readable and immutable snapshot histories remain lightweight in browser memory.
- **MVP Module Scope:** Only the **Sorting Lab** (3 quadratic/adaptive comparison sorts), **Home**, **Learn**, and **About** sections are active in `v0.1.0`. **Search Lab**, **Pathfinding Lab**, **Data Structures**, and **Practice** are explicitly badged *Coming Soon* and disabled.

---

## Planned Enhancements

See [ROADMAP.md](./ROADMAP.md) for proposed milestones covering `v0.2` (Merge Sort & Quick Sort), `v0.3` (Linear & Binary Search), `v0.4` (Stacks & Queues), `v0.5` (BFS & DFS), and `v1.0` (Practice challenges and broader DSA modules).

---

## Privacy & Security

AlgoMotion runs **100% locally in the user's browser**:
- No backend server, database, or external API requests.
- No telemetry, analytics, or user-input collection.
- No persistent tracking cookies or local user-data storage by default.
- Strict integer validation and standard React escaped text rendering (zero `dangerouslySetInnerHTML`).
