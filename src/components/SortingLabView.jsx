import React from 'react';
import { BarChart3, GraduationCap } from 'lucide-react';
import { ALGORITHMS } from '../algorithms/index.js';
import { VisualizationPanel } from './VisualizationPanel.jsx';
import { StepExplanationPanel } from './StepExplanationPanel.jsx';
import { PlaybackToolbar } from './PlaybackToolbar.jsx';
import { ComplexityPanel } from './ComplexityPanel.jsx';
import { PseudocodePanel } from './PseudocodePanel.jsx';

export function SortingLabView({
  sortingLab,
  onGenerateRandomArray,
  onApplyCustomArray,
  onOpenLearnForCurrent,
}) {
  const {
    algorithmId,
    sourceArray,
    currentStep,
    currentStepIndex,
    totalSteps,
    progressPercent,
    isPlaying,
    isAtStart,
    isAtEnd,
    speed,
    stepForward,
    stepBack,
    togglePlayPause,
    reset,
    setSpeed,
    selectAlgorithm,
  } = sortingLab;

  const activeAlgorithm = ALGORITHMS[algorithmId];

  return (
    <div className="sorting-lab-container">
      {/* Lab Hero Title Row */}
      <div className="lab-hero-header">
        <div className="lab-hero-title-group">
          <span className="lab-hero-icon" aria-hidden="true">
            <BarChart3 size={30} />
          </span>
          <div>
            <h1 className="lab-hero-headline">
              <span className="headline-indigo">Sorting </span>
              <span className="headline-coral">Laboratory</span>
            </h1>
            <p className="lab-hero-subtitle">
              Visualize, understand and learn sorting algorithms with step-by-step animations.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="learning-lab-pill"
          onClick={onOpenLearnForCurrent}
          title={`Read educational notes on ${activeAlgorithm.name}`}
        >
          <GraduationCap size={18} aria-hidden="true" />
          <span>Interactive Learning Lab</span>
        </button>
      </div>

      {/* Middle Row: Visualization Chart + Synchronized Step Explanation */}
      <div className="lab-middle-grid">
        <VisualizationPanel
          algorithmId={algorithmId}
          onSelectAlgorithm={selectAlgorithm}
          currentStep={currentStep}
        />

        <StepExplanationPanel
          algorithmId={algorithmId}
          currentStep={currentStep}
          currentStepIndex={currentStepIndex}
          totalSteps={totalSteps}
          progressPercent={progressPercent}
        />
      </div>

      {/* Full-Width Playback Toolbar + Custom Input Drawer */}
      <PlaybackToolbar
        isPlaying={isPlaying}
        isAtStart={isAtStart}
        isAtEnd={isAtEnd}
        speed={speed}
        onStepBack={stepBack}
        onStepForward={stepForward}
        onTogglePlayPause={togglePlayPause}
        onReset={reset}
        onChangeSpeed={setSpeed}
        onGenerateRandomArray={onGenerateRandomArray}
        onApplyCustomArray={onApplyCustomArray}
        currentSourceArray={sourceArray}
      />

      {/* Bottom Row: Algorithm Complexity + Synchronized Pseudocode */}
      <div className="lab-bottom-grid">
        <ComplexityPanel algorithm={activeAlgorithm} />
        <PseudocodePanel algorithm={activeAlgorithm} currentStep={currentStep} />
      </div>
    </div>
  );
}
