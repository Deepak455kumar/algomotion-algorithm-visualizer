import React from 'react';
import { Code2, Play } from 'lucide-react';

export function PseudocodePanel({ algorithm, currentStep }) {
  return (
    <section
      className="glass-card pseudocode-card"
      aria-label={`Pseudocode for ${algorithm.name}`}
      data-testid="pseudocode-panel"
    >
      <div className="pseudocode-header-row">
        <div className="panel-heading-row">
          <span className="panel-icon-badge orange" aria-hidden="true">
            <Code2 size={18} />
          </span>
          <h2 className="panel-heading" data-testid="pseudocode-heading">
            Pseudocode &mdash; {algorithm.name}
          </h2>
        </div>

        <span className="pseudocode-step-pill" data-testid="pseudocode-event-badge">
          <span className="step-pill-dot" aria-hidden="true" />
          <span>Current: {currentStep.eventLabel}</span>
        </span>
      </div>

      <div className="pseudocode-code-box" role="region" aria-label="Synchronized pseudocode lines">
        <ol className="pseudocode-lines-list">
          {algorithm.pseudocode.map((lineObj) => {
            const isActive = currentStep.pseudocodeLine === lineObj.line;
            return (
              <li
                key={lineObj.line}
                className={`pseudocode-line ${isActive ? 'is-active' : ''}`}
                data-testid={`pseudocode-line-${lineObj.line}`}
                data-active={isActive ? 'true' : 'false'}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="pseudo-line-num" aria-hidden="true">
                  {lineObj.line}
                </span>
                <span className="pseudo-line-marker" aria-hidden="true">
                  {isActive && <Play size={12} className="active-line-arrow" />}
                </span>
                <code
                  className="pseudo-line-code"
                  style={{ paddingLeft: `${lineObj.indent * 1.15}rem` }}
                >
                  {lineObj.tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={`tok-${tok.type}`}>
                      {tok.text}
                    </span>
                  ))}
                </code>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
