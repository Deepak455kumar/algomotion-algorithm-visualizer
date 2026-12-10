import React from 'react';
import { Compass, Info, Lock, Layers } from 'lucide-react';

const ROADMAP_MILESTONES = Object.freeze([
  {
    version: 'v0.1.0 (Current MVP)',
    status: 'Released',
    items: [
      'Optimized Bubble Sort, Selection Sort, and Insertion Sort',
      'Deterministic step snapshots with Step Back, Step Forward, Play, Pause, Reset & Speed',
      'Synchronized pseudocode highlighting, counters, and Big-O complexity cards',
      'Validated custom integer input (supporting duplicates and negative numbers) & random arrays',
    ],
  },
  {
    version: 'v0.2 (Proposed)',
    status: 'Planned',
    items: ['Merge Sort visualization', 'Quick Sort partition & pivot visualization'],
  },
  {
    version: 'v0.3 (Proposed)',
    status: 'Planned',
    items: ['Search Lab: Linear Search and Binary Search step visualizers'],
  },
  {
    version: 'v0.4 (Proposed)',
    status: 'Planned',
    items: ['Data Structures Lab: Interactive Stack and Queue operations'],
  },
  {
    version: 'v0.5 (Proposed)',
    status: 'Planned',
    items: ['Pathfinding Lab: Breadth-First Search (BFS) and Depth-First Search (DFS)'],
  },
  {
    version: 'v1.0 (Proposed)',
    status: 'Planned',
    items: [
      'Expanded DSA learning modules & guided Practice challenges',
      'Extended accessibility refinements and performance hardening',
    ],
  },
]);

export function AboutView() {
  return (
    <div className="secondary-view-container" data-testid="about-view">
      <header className="glass-card view-banner-card">
        <div className="panel-heading-row">
          <span className="panel-icon-badge coral" aria-hidden="true">
            <Info size={20} />
          </span>
          <div>
            <h1 className="view-banner-title">About AlgoMotion</h1>
            <p className="view-banner-subtitle">
              Version 0.1.0 &mdash; Interactive Data Structures &amp; Algorithms Visualizer
            </p>
          </div>
        </div>
      </header>

      <div className="two-col-cards-grid">
        <section className="glass-card about-detail-card">
          <div className="panel-heading-row">
            <Layers size={19} className="highlight-icon purple" aria-hidden="true" />
            <h2 className="panel-heading">Deterministic Architecture</h2>
          </div>
          <p className="learn-paragraph">
            AlgoMotion executes real in-place sorting algorithms and captures immutable snapshots of
            every comparison, swap, minimum discovery, shift, and key insertion. Because every step
            is stored deterministically, stepping backward or scrubbing speed never causes visual
            drift or stale timer mutations.
          </p>
          <p className="learn-paragraph">
            <strong>Practical MVP Bounds:</strong> Random arrays support 5&ndash;30 items and custom
            arrays support 1&ndash;30 whole integers (-999 to 999) so bar values and step counts
            remain crisp and memory-efficient across desktop and mobile devices.
          </p>
        </section>

        <section className="glass-card about-detail-card">
          <div className="panel-heading-row">
            <Lock size={19} className="highlight-icon green" aria-hidden="true" />
            <h2 className="panel-heading">Privacy &amp; Security</h2>
          </div>
          <p className="learn-paragraph">
            AlgoMotion runs 100% locally in your browser as a static React + Vite application.
            Custom arrays you type never leave your device: there is no backend server, no external
            API dependencies, no persistent user-data tracking, and no unsafe HTML rendering.
          </p>
        </section>
      </div>

      <section className="glass-card roadmap-card" aria-label="Proposed project roadmap">
        <div className="panel-heading-row">
          <Compass size={20} className="highlight-icon coral" aria-hidden="true" />
          <h2 className="panel-heading">Proposed Release Roadmap</h2>
        </div>
        <p className="roadmap-disclaimer">
          Future versions below represent proposed educational milestones rather than fixed
          deadlines.
        </p>

        <div className="roadmap-grid">
          {ROADMAP_MILESTONES.map((milestone) => (
            <div key={milestone.version} className="roadmap-item-card">
              <div className="roadmap-item-top">
                <strong>{milestone.version}</strong>
                <span
                  className={`mini-pill ${
                    milestone.status === 'Released' ? 'mint' : 'peach'
                  }`}
                >
                  {milestone.status}
                </span>
              </div>
              <ul className="learn-bullet-list">
                {milestone.items.map((entry, idx) => (
                  <li key={idx}>{entry}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
