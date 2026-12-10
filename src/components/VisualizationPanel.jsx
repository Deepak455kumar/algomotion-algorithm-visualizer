import React, { useMemo } from 'react';
import { ArrowDownUp, Layers, Sparkles, Check } from 'lucide-react';
import { ALGORITHMS, ALGORITHM_ORDER } from '../algorithms/index.js';

const TAB_ICONS = {
  bubble: Sparkles,
  selection: Layers,
  insertion: ArrowDownUp,
};

function computeAxisBounds(values) {
  if (!values || values.length === 0) {
    return { minAxis: 0, maxAxis: 100, ticks: [100, 80, 60, 40, 20, 0] };
  }

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);

  if (rawMin >= 0) {
    const top = Math.max(20, Math.ceil(Math.max(rawMax, 100) / 10) * 10);
    const step = top <= 100 ? 10 : Math.ceil(top / 10 / 10) * 10;
    const adjustedTop = Math.ceil(top / step) * step;
    const ticks = [];
    for (let val = adjustedTop; val >= 0; val -= step) {
      ticks.push(val);
    }
    return { minAxis: 0, maxAxis: adjustedTop, ticks };
  }

  // Bidirectional scale supporting negative values accurately
  const maxAbs = Math.max(Math.abs(rawMin), Math.abs(rawMax), 20);
  const rawStep = Math.max(10, Math.ceil(maxAbs / 5 / 10) * 10);
  const minAxis = Math.floor(rawMin / rawStep) * rawStep;
  const maxAxis = Math.max(0, Math.ceil(rawMax / rawStep) * rawStep);
  const ticks = [];
  for (let val = maxAxis; val >= minAxis; val -= rawStep) {
    ticks.push(val);
  }
  if (!ticks.includes(0)) {
    ticks.push(0);
    ticks.sort((a, b) => b - a);
  }
  return { minAxis, maxAxis, ticks };
}

function getBarVisualState(index, step) {
  const isComparePrimary = step.comparingIndices[0] === index;
  const isCompareSecondary = step.comparingIndices[1] === index;
  const isSwapped = step.swappedIndices.includes(index);
  const isShifted = step.shiftedIndices.includes(index);
  const isSelected = step.selectedIndices.includes(index);
  const isSorted = step.sortedIndices.includes(index);

  if (isSwapped) {
    return {
      stateKey: 'swapped',
      stateLabel: 'Swapped',
      shortTag: 'SWP',
    };
  }
  if (isShifted) {
    return {
      stateKey: 'shifted',
      stateLabel: 'Shifted right',
      shortTag: 'SHF',
    };
  }
  if (isComparePrimary) {
    return {
      stateKey: 'compare-primary',
      stateLabel: 'Active comparison',
      shortTag: 'CMP',
    };
  }
  if (isCompareSecondary) {
    return {
      stateKey: 'compare-secondary',
      stateLabel: 'Second compared item',
      shortTag: 'CMP2',
    };
  }
  if (isSelected) {
    return {
      stateKey: 'selected',
      stateLabel: 'Selected item',
      shortTag: 'SEL',
    };
  }
  if (isSorted) {
    return {
      stateKey: 'sorted',
      stateLabel: 'Sorted',
      shortTag: '✓',
    };
  }
  return {
    stateKey: 'unsorted',
    stateLabel: 'Unsorted',
    shortTag: null,
  };
}

export function VisualizationPanel({
  algorithmId,
  onSelectAlgorithm,
  currentStep,
}) {
  const values = currentStep.array;
  const { minAxis, maxAxis, ticks } = useMemo(
    () => computeAxisBounds(values),
    [values]
  );

  const totalSpan = Math.max(1, maxAxis - minAxis);
  const zeroBottomPercent = ((0 - minAxis) / totalSpan) * 100;
  const isDense = values.length > 20;

  return (
    <section
      className="glass-card visualization-card"
      aria-label="Sorting visualization panel"
    >
      {/* Algorithm Switcher Tabs */}
      <div className="algo-tabs-row" role="tablist" aria-label="Sorting algorithms">
        {ALGORITHM_ORDER.map((id) => {
          const algo = ALGORITHMS[id];
          const TabIcon = TAB_ICONS[id];
          const isActive = id === algorithmId;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`algo-tab-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectAlgorithm(id)}
              data-testid={`algo-tab-${id}`}
            >
              <TabIcon size={17} aria-hidden="true" />
              <span>{algo.name}</span>
            </button>
          );
        })}
      </div>

      {/* Auxiliary Held-Key Indicator for Insertion Sort */}
      {currentStep.activeKey && (
        <div className="held-key-banner" data-testid="held-key-indicator">
          <span className="held-key-dot" aria-hidden="true" />
          <span>
            Held <code>key</code> variable: <strong>{currentStep.activeKey.value}</strong>
          </span>
        </div>
      )}

      {/* Animated Bar Chart Stage */}
      <div className="chart-stage" data-testid="bar-chart-stage">
        {/* Y-Axis Labels */}
        <div className="chart-y-axis" aria-hidden="true">
          {ticks.map((tick) => {
            const bottomPct = ((tick - minAxis) / totalSpan) * 100;
            return (
              <span
                key={tick}
                className="y-axis-tick-label"
                style={{ bottom: `${bottomPct}%` }}
              >
                {tick}
              </span>
            );
          })}
        </div>

        {/* Plot Area with Gridlines & Bars */}
        <div className="chart-plot-area">
          {/* Horizontal gridlines */}
          <div className="chart-gridlines" aria-hidden="true">
            {ticks.map((tick) => {
              const bottomPct = ((tick - minAxis) / totalSpan) * 100;
              return (
                <div
                  key={tick}
                  className={`chart-gridline ${tick === 0 ? 'is-zero-line' : ''}`}
                  style={{ bottom: `${bottomPct}%` }}
                />
              );
            })}
          </div>

          {/* Bars Container */}
          <div
            className={`chart-bars-row ${isDense ? 'is-dense' : ''}`}
            role="list"
            aria-label={`Array of ${values.length} items`}
          >
            {values.map((val, idx) => {
              const visual = getBarVisualState(idx, currentStep);
              const magnitudePct = (Math.abs(val) / totalSpan) * 100;
              const visibleHeightPct = val === 0 ? 1.5 : Math.max(3.5, magnitudePct);

              const barStyle =
                val >= 0
                  ? {
                      bottom: `${zeroBottomPercent}%`,
                      height: `${visibleHeightPct}%`,
                    }
                  : {
                      bottom: `${Math.max(0, zeroBottomPercent - visibleHeightPct)}%`,
                      height: `${visibleHeightPct}%`,
                    };

              const isCompactBar = visibleHeightPct < 14;

              return (
                <div
                  key={idx}
                  role="listitem"
                  aria-label={`Index ${idx}: value ${val}, ${visual.stateLabel}`}
                  className="bar-column"
                  data-testid={`array-bar-${idx}`}
                  data-bar-value={val}
                  data-bar-state={visual.stateKey}
                >
                  <div className="bar-track">
                    <div
                      className={`bar-fill state-${visual.stateKey} ${
                        val < 0 ? 'is-negative' : ''
                      } ${isCompactBar ? 'is-compact' : ''}`}
                      style={barStyle}
                    >
                      <span className="bar-value-label">{val}</span>
                      {visual.shortTag && (
                        <span className="bar-state-marker" aria-hidden="true">
                          {visual.shortTag === '✓' ? <Check size={10} strokeWidth={3} /> : visual.shortTag}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="bar-index-label" aria-hidden="true">
                    {idx}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Legend */}
      <div className="chart-legend" aria-label="Bar state color and marker legend">
        <div className="legend-item">
          <span className="legend-swatch swatch-compare-primary" aria-hidden="true" />
          <span>Comparing (CMP)</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch swatch-compare-secondary" aria-hidden="true" />
          <span>Second / Swap (SWP)</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch swatch-selected" aria-hidden="true" />
          <span>Selected / Key (SEL)</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch swatch-sorted" aria-hidden="true" />
          <span>Sorted (✓)</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch swatch-unsorted" aria-hidden="true" />
          <span>Unsorted</span>
        </div>
      </div>
    </section>
  );
}
