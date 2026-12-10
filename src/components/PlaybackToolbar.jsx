import React, { useState } from 'react';
import {
  Dices,
  FastForward,
  Pause,
  PencilLine,
  Play,
  Rewind,
  RotateCcw,
  X,
  Check,
} from 'lucide-react';
import {
  DEFAULT_ARRAY_SIZE,
  MAX_ARRAY_SIZE,
  MIN_RANDOM_SIZE,
  parseCustomArrayInput,
} from '../utils/arrayInput.js';
import { MAX_SPEED, MIN_SPEED } from '../hooks/usePlayback.js';

const PRESET_EXAMPLES = Object.freeze([
  { label: 'Balanced Sample', text: '64, 28, 93, 12, 76, 39' },
  { label: 'Already Sorted', text: '12, 24, 36, 48, 60, 72' },
  { label: 'Reverse Sorted', text: '90, 75, 60, 45, 30, 15' },
  { label: 'With Duplicates', text: '42, 18, 42, 9, 18, 30, 9' },
  { label: 'With Negatives', text: '35, -20, 50, -10, 0, 25, -35' },
]);

export function PlaybackToolbar({
  isPlaying,
  isAtStart,
  isAtEnd,
  speed,
  onStepBack,
  onStepForward,
  onTogglePlayPause,
  onReset,
  onChangeSpeed,
  onGenerateRandomArray,
  onApplyCustomArray,
  currentSourceArray,
}) {
  const [randomSize, setRandomSize] = useState(() =>
    Math.min(
      MAX_ARRAY_SIZE,
      Math.max(MIN_RANDOM_SIZE, currentSourceArray.length || DEFAULT_ARRAY_SIZE)
    )
  );
  const [customDrawerOpen, setCustomDrawerOpen] = useState(false);
  const [customText, setCustomText] = useState(() => currentSourceArray.join(', '));
  const [validationError, setValidationError] = useState('');

  const handleOpenCustom = () => {
    if (!customDrawerOpen) {
      setCustomText(currentSourceArray.join(', '));
      setValidationError('');
    }
    setCustomDrawerOpen((prev) => !prev);
  };

  const handleNewRandom = () => {
    setValidationError('');
    onGenerateRandomArray(randomSize);
  };

  const handleRandomSizeChange = (event) => {
    const nextSize = Number(event.target.value);
    setRandomSize(nextSize);
    onGenerateRandomArray(nextSize);
  };

  const handleCustomSubmit = (event) => {
    event.preventDefault();
    const parsed = parseCustomArrayInput(customText);
    if (!parsed.ok) {
      setValidationError(parsed.error);
      return;
    }
    setValidationError('');
    onApplyCustomArray(parsed.values);
    setCustomDrawerOpen(false);
  };

  const handleApplyPreset = (presetText) => {
    setCustomText(presetText);
    setValidationError('');
  };

  return (
    <div className="playback-toolbar-stack">
      <section
        className="glass-card playback-toolbar"
        aria-label="Playback and array controls"
      >
        {/* Step & Transport Controls */}
        <div className="toolbar-transport-group">
          <button
            type="button"
            className="toolbar-btn soft-lavender"
            onClick={onStepBack}
            disabled={isAtStart}
            data-testid="step-back-btn"
          >
            <Rewind size={15} aria-hidden="true" />
            <span>Step Back</span>
          </button>

          <button
            type="button"
            className="toolbar-btn soft-lavender"
            onClick={onStepForward}
            disabled={isAtEnd}
            data-testid="step-forward-btn"
          >
            <FastForward size={15} aria-hidden="true" />
            <span>Step Forward</span>
          </button>

          <button
            type="button"
            className="toolbar-btn primary-purple"
            onClick={onTogglePlayPause}
            data-testid="play-pause-btn"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <>
                <Pause size={16} aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={16} aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="toolbar-btn soft-lavender"
            onClick={onReset}
            disabled={isAtStart && !isPlaying}
            data-testid="reset-btn"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <span className="toolbar-divider" aria-hidden="true" />

        {/* Speed Control */}
        <div className="toolbar-speed-group">
          <label htmlFor="playback-speed-slider" className="speed-title">
            Speed
          </label>
          <div className="speed-slider-row">
            <span className="speed-bound-label" aria-hidden="true">
              {MIN_SPEED}x
            </span>
            <input
              id="playback-speed-slider"
              type="range"
              min={MIN_SPEED}
              max={MAX_SPEED}
              step={0.25}
              value={speed}
              onChange={(e) => onChangeSpeed(Number(e.target.value))}
              className="purple-range-slider"
              aria-label="Playback speed multiplier"
              data-testid="speed-slider"
            />
            <span className="speed-bound-label" aria-hidden="true">
              {MAX_SPEED}x
            </span>
            <span className="speed-readout-pill" data-testid="speed-value">
              {speed}x
            </span>
          </div>
        </div>

        <span className="toolbar-divider" aria-hidden="true" />

        {/* Array Size & Array Generation Controls */}
        <div className="toolbar-array-group">
          <div className="array-size-control">
            <label htmlFor="random-size-slider" className="size-label">
              Size: <strong>{randomSize}</strong>
            </label>
            <input
              id="random-size-slider"
              type="range"
              min={MIN_RANDOM_SIZE}
              max={MAX_ARRAY_SIZE}
              step={1}
              value={randomSize}
              onChange={handleRandomSizeChange}
              className="purple-range-slider compact"
              aria-label="Random array length"
              data-testid="array-size-slider"
            />
          </div>

          <button
            type="button"
            className="toolbar-btn soft-lavender"
            onClick={handleNewRandom}
            data-testid="new-array-btn"
          >
            <Dices size={16} aria-hidden="true" />
            <span>New Array</span>
          </button>

          <button
            type="button"
            className={`toolbar-btn soft-mint ${customDrawerOpen ? 'is-open' : ''}`}
            onClick={handleOpenCustom}
            aria-expanded={customDrawerOpen}
            aria-controls="custom-array-panel"
            data-testid="custom-input-btn"
          >
            <PencilLine size={16} aria-hidden="true" />
            <span>Custom Input</span>
          </button>
        </div>
      </section>

      {/* Expandable Validated Custom Array Panel */}
      {customDrawerOpen && (
        <section
          id="custom-array-panel"
          className="glass-card custom-input-drawer"
          aria-label="Custom array input"
          data-testid="custom-input-drawer"
        >
          <form onSubmit={handleCustomSubmit} noValidate>
            <div className="custom-drawer-header">
              <div>
                <h3 className="custom-drawer-title">Custom Integer Array</h3>
                <p className="custom-drawer-subtitle">
                  Enter 1 to {MAX_ARRAY_SIZE} comma-separated whole integers (range -999 to 999).
                  Duplicates and negative values are supported.
                </p>
              </div>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => {
                  setCustomDrawerOpen(false);
                  setValidationError('');
                }}
                aria-label="Close custom input panel"
              >
                <X size={17} />
              </button>
            </div>

            <div className="custom-input-row">
              <label htmlFor="custom-array-field" className="sr-only">
                Comma-separated integers
              </label>
              <input
                id="custom-array-field"
                type="text"
                value={customText}
                onChange={(e) => {
                  setCustomText(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="64, 28, 93, 12, 76, 39"
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? 'custom-array-error' : undefined}
                className={`custom-array-input ${validationError ? 'has-error' : ''}`}
                data-testid="custom-array-input"
              />
              <button
                type="submit"
                className="toolbar-btn primary-purple"
                data-testid="apply-custom-array-btn"
              >
                <Check size={16} aria-hidden="true" />
                <span>Apply Array</span>
              </button>
            </div>

            {validationError && (
              <p
                id="custom-array-error"
                role="alert"
                className="custom-input-error"
                data-testid="custom-array-error"
              >
                {validationError}
              </p>
            )}

            <div className="preset-chips-row">
              <span className="preset-chips-label">Quick presets:</span>
              {PRESET_EXAMPLES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className="preset-chip-btn"
                  onClick={() => handleApplyPreset(preset.text)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
