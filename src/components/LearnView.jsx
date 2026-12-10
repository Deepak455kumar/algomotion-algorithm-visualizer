import React from 'react';
import { ArrowRight, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';
import { ALGORITHMS, ALGORITHM_ORDER } from '../algorithms/index.js';

export function LearnView({ onVisualizeAlgorithm }) {
  return (
    <div className="secondary-view-container" data-testid="learn-view">
      <header className="glass-card view-banner-card">
        <div className="panel-heading-row">
          <span className="panel-icon-badge orange" aria-hidden="true">
            <BookOpen size={20} />
          </span>
          <div>
            <h1 className="view-banner-title">Sorting Algorithm Study Guide</h1>
            <p className="view-banner-subtitle">
              Concise computer science notes matched directly to AlgoMotion&rsquo;s implemented
              algorithms.
            </p>
          </div>
        </div>
      </header>

      <div className="learn-cards-stack">
        {ALGORITHM_ORDER.map((id) => {
          const algo = ALGORITHMS[id];
          return (
            <article
              key={id}
              id={`learn-${id}`}
              className="glass-card learn-algo-card"
              data-testid={`learn-card-${id}`}
            >
              <div className="learn-card-header">
                <div>
                  <h2 className="learn-algo-name">{algo.name}</h2>
                  <p className="learn-algo-tagline">{algo.tagline}</p>
                </div>

                <button
                  type="button"
                  className="toolbar-btn primary-purple"
                  onClick={() => onVisualizeAlgorithm(id)}
                >
                  <span>Try in Sorting Lab</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>

              {/* Property Pills */}
              <div className="learn-badges-row">
                <span className="mini-pill lavender">
                  Best: <strong>{algo.complexity.best}</strong>
                </span>
                <span className="mini-pill peach">
                  Avg / Worst: <strong>{algo.complexity.average}</strong>
                </span>
                <span className="mini-pill mint">
                  Auxiliary Space: <strong>{algo.complexity.space}</strong>
                </span>
                <span className="mini-pill neutral">
                  In-Place: <strong>{algo.properties.inPlace ? 'Yes' : 'No'}</strong>
                </span>
                <span className={`mini-pill ${algo.properties.stable ? 'mint' : 'peach'}`}>
                  Stability: <strong>{algo.properties.stable ? 'Stable' : 'Not Stable'}</strong>
                </span>
              </div>

              <div className="learn-two-col">
                <div>
                  <h3 className="learn-section-label">How It Works</h3>
                  <p className="learn-paragraph">{algo.education.howItWorks}</p>

                  <h3 className="learn-section-label">When It Is Useful</h3>
                  <p className="learn-paragraph">{algo.education.whenUseful}</p>
                </div>

                <div>
                  <h3 className="learn-section-label">Worked Example</h3>
                  <div className="learn-example-box">{algo.education.example}</div>

                  <div className="learn-pros-cons-grid">
                    <div>
                      <h4 className="pros-heading">
                        <CheckCircle size={15} aria-hidden="true" />
                        <span>Strengths</span>
                      </h4>
                      <ul className="learn-bullet-list">
                        {algo.education.strengths.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="cons-heading">
                        <AlertCircle size={15} aria-hidden="true" />
                        <span>Limitations</span>
                      </h4>
                      <ul className="learn-bullet-list">
                        {algo.education.limitations.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
