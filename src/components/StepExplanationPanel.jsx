import React from 'react';
import { ArrowLeftRight, Layers, Repeat, Target } from 'lucide-react';

export function StepExplanationPanel({
  algorithmId,
  currentStep,
  currentStepIndex,
  totalSteps,
  progressPercent,
}) {
  const maxStepNumber = Math.max(1, totalSteps - 1);
  const displayStepNumber = totalSteps <= 1 ? 1 : currentStepIndex;

  return (
    <section
      className="glass-card step-explanation-card"
      aria-label="Inside this step"
    >
      <div className="panel-heading-row">
        <span className="panel-icon-badge coral" aria-hidden="true">
          <Target size={19} />
        </span>
        <h2 className="panel-heading">Inside this step</h2>
      </div>

      {/* Live region announces step transitions to assistive technologies */}
      <div
        className="step-live-content"
        aria-live="polite"
        aria-atomic="true"
      >
        <div
          className="step-operation-banner"
          data-testid="current-operation-banner"
        >
          <p className="step-operation-title">{currentStep.title}</p>
        </div>

        <p
          className="step-explanation-text"
          data-testid="step-explanation-text"
        >
          {currentStep.explanation}
        </p>
      </div>

      {/* Real Counters Derived Strictly from Algorithm Execution */}
      <div className="step-metrics-grid">
        <div className="metric-tile lavender">
          <ArrowLeftRight size={17} className="metric-icon" aria-hidden="true" />
          <span className="metric-label">Comparisons</span>
          <strong
            className="metric-value"
            data-testid="comparison-count"
          >
            {currentStep.comparisons}
          </strong>
        </div>

        <div className="metric-tile mint">
          <Repeat size={17} className="metric-icon" aria-hidden="true" />
          <span className="metric-label">Swaps</span>
          <strong
            className="metric-value"
            data-testid="swap-count"
          >
            {currentStep.swaps}
          </strong>
          {algorithmId === 'insertion' && (
            <span
              className="metric-subnote"
              data-testid="shift-count"
            >
              Shifts: {currentStep.shifts}
            </span>
          )}
        </div>

        <div className="metric-tile peach">
          <Layers size={17} className="metric-icon" aria-hidden="true" />
          <span className="metric-label">Step</span>
          <strong
            className="metric-value step-fraction"
            data-testid="step-counter"
          >
            <span>{displayStepNumber}</span>
            <small> / {maxStepNumber}</small>
          </strong>
        </div>
      </div>

      {/* Deterministically Computed Progress Bar */}
      <div className="step-progress-block">
        <div className="progress-label-row">
          <span className="progress-title">Progress</span>
          <strong
            className="progress-pct"
            data-testid="step-progress-percent"
          >
            {progressPercent}%
          </strong>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Algorithm execution progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
