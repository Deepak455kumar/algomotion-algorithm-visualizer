import React from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ALGORITHMS, ALGORITHM_ORDER } from '../algorithms/index.js';

export function HomeView({ onLaunchSortingLab, onOpenLearn }) {
  return (
    <div className="secondary-view-container" data-testid="home-view">
      <section className="glass-card home-hero-card">
        <div className="home-hero-badge">
          <Sparkles size={15} aria-hidden="true" />
          <span>AlgoMotion v0.1.0 &mdash; Sorting Laboratory MVP</span>
        </div>

        <h1 className="secondary-hero-title">
          Master Algorithms Through <span className="headline-coral">Real Execution</span>
        </h1>

        <p className="secondary-hero-lead">
          AlgoMotion visualizes genuine step-by-step sorting operations with deterministic state
          snapshots, live comparison and swap counters, Big-O complexity tables, and synchronized
          pseudocode highlighting.
        </p>

        <div className="home-cta-row">
          <button
            type="button"
            className="toolbar-btn primary-purple cta-large"
            onClick={() => onLaunchSortingLab('bubble')}
            data-testid="home-launch-sorting-btn"
          >
            <BarChart3 size={18} aria-hidden="true" />
            <span>Open Sorting Laboratory</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="toolbar-btn soft-lavender cta-large"
            onClick={onOpenLearn}
          >
            <BookOpen size={18} aria-hidden="true" />
            <span>Explore Algorithm Notes</span>
          </button>
        </div>
      </section>

      <section aria-label="Available sorting algorithms">
        <h2 className="section-sub-heading">Interactive Algorithms in v0.1.0</h2>
        <div className="three-col-cards-grid">
          {ALGORITHM_ORDER.map((id) => {
            const algo = ALGORITHMS[id];
            return (
              <article key={id} className="glass-card home-algo-card">
                <div className="home-algo-top">
                  <h3 className="home-algo-title">{algo.name}</h3>
                  <span className="mini-pill purple">{algo.complexity.best} best</span>
                </div>
                <p className="home-algo-desc">{algo.tagline}</p>
                <ul className="home-algo-facts">
                  <li>
                    <strong>Average / Worst:</strong> {algo.complexity.average} /{' '}
                    {algo.complexity.worst}
                  </li>
                  <li>
                    <strong>Auxiliary Space:</strong> {algo.complexity.space} (in-place)
                  </li>
                  <li>
                    <strong>Stability:</strong>{' '}
                    {algo.properties.stable ? 'Stable' : 'Unstable (swap-based)'}
                  </li>
                </ul>
                <button
                  type="button"
                  className="toolbar-btn soft-lavender full-width-btn"
                  onClick={() => onLaunchSortingLab(id)}
                  data-testid={`home-open-${id}`}
                >
                  <span>Visualize {algo.name}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="three-col-cards-grid" aria-label="Platform principles">
        <div className="glass-card feature-highlight-card">
          <CheckCircle2 size={22} className="highlight-icon purple" aria-hidden="true" />
          <h3>Mathematically Honest</h3>
          <p>
            Every bar transition, comparison count, swap, and shift comes directly from immutable
            algorithm execution snapshots &mdash; never fabricated animations.
          </p>
        </div>
        <div className="glass-card feature-highlight-card">
          <Code2 size={22} className="highlight-icon coral" aria-hidden="true" />
          <h3>Synchronized Pseudocode</h3>
          <p>
            Step forward or backward one operation at a time and watch the exact pseudocode line
            and step explanation update in lockstep.
          </p>
        </div>
        <div className="glass-card feature-highlight-card">
          <ShieldCheck size={22} className="highlight-icon green" aria-hidden="true" />
          <h3>100% Browser-Local</h3>
          <p>
            Runs entirely in your browser with zero backend calls, zero user-input telemetry, and
            strict custom input validation.
          </p>
        </div>
      </section>
    </div>
  );
}
