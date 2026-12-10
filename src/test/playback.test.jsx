import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { BASE_STEP_DELAY_MS, useSortingLab } from '../hooks/usePlayback.js';
import App from '../App.jsx';

describe('Deterministic Playback Hook & UI Controls', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('supports Step Forward, Step Back, and Reset accurately', () => {
    const { result } = renderHook(() => useSortingLab('bubble', [30, 10, 20]));

    expect(result.current.currentStepIndex).toBe(0);
    expect([...result.current.currentStep.array]).toEqual([30, 10, 20]);

    // Step Forward 1: Compare 30 and 10
    act(() => {
      result.current.stepForward();
    });
    expect(result.current.currentStepIndex).toBe(1);
    expect(result.current.currentStep.eventType).toBe('compare');
    expect(result.current.currentStep.comparisons).toBe(1);

    // Step Forward 2: Swap 30 and 10 -> [10, 30, 20]
    act(() => {
      result.current.stepForward();
    });
    expect(result.current.currentStepIndex).toBe(2);
    expect(result.current.currentStep.eventType).toBe('swap');
    expect([...result.current.currentStep.array]).toEqual([10, 30, 20]);
    expect(result.current.currentStep.swaps).toBe(1);

    // Step Back restores exact previous snapshot [30, 10, 20] with 0 swaps
    act(() => {
      result.current.stepBack();
    });
    expect(result.current.currentStepIndex).toBe(1);
    expect([...result.current.currentStep.array]).toEqual([30, 10, 20]);
    expect(result.current.currentStep.swaps).toBe(0);

    // Reset restores step 0
    act(() => {
      result.current.reset();
    });
    expect(result.current.currentStepIndex).toBe(0);
    expect(result.current.currentStep.comparisons).toBe(0);
  });

  it('handles Play, Pause, Resume, Speed changes, and automatic stop on completion', () => {
    const { result } = renderHook(() => useSortingLab('bubble', [20, 10]));
    const total = result.current.totalSteps;

    // Set speed to 1x (600ms per step)
    act(() => {
      result.current.setSpeed(1);
      result.current.play();
    });
    expect(result.current.isPlaying).toBe(true);

    // Calling play() repeatedly must not create duplicate timers
    act(() => {
      result.current.play();
    });

    act(() => {
      vi.advanceTimersByTime(BASE_STEP_DELAY_MS);
    });
    expect(result.current.currentStepIndex).toBe(1);

    // Pause stops timer progression
    act(() => {
      result.current.pause();
    });
    expect(result.current.isPlaying).toBe(false);

    act(() => {
      vi.advanceTimersByTime(BASE_STEP_DELAY_MS * 5);
    });
    expect(result.current.currentStepIndex).toBe(1);

    // Speed up to 3x (200ms per step) and Resume
    act(() => {
      result.current.setSpeed(3);
      result.current.play();
    });
    expect(result.current.isPlaying).toBe(true);

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current.currentStepIndex).toBe(2);

    // Run until completion and confirm automatic stop
    act(() => {
      vi.advanceTimersByTime(200 * (total + 3));
    });
    expect(result.current.currentStepIndex).toBe(total - 1);
    expect(result.current.currentStep.eventType).toBe('complete');
    expect(result.current.isPlaying).toBe(false);
  });

  it('cancels playback and resets state on algorithm change, new array, and unmount', () => {
    const { result, unmount } = renderHook(() =>
      useSortingLab('bubble', [40, 20, 10])
    );

    act(() => {
      result.current.setSpeed(1);
      result.current.play();
    });
    act(() => {
      vi.advanceTimersByTime(BASE_STEP_DELAY_MS);
    });
    expect(result.current.currentStepIndex).toBe(1);

    // Switch algorithm cancels playback and resets step index
    act(() => {
      result.current.selectAlgorithm('selection');
    });
    expect(result.current.algorithmId).toBe('selection');
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.currentStepIndex).toBe(0);

    // Start again then update array
    act(() => {
      result.current.play();
    });
    act(() => {
      result.current.updateArray([9, 3, 6]);
    });
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.currentStepIndex).toBe(0);
    expect([...result.current.currentStep.array]).toEqual([9, 3, 6]);

    // Start playing and unmount cleanly with no timer errors
    act(() => {
      result.current.play();
    });
    unmount();
    expect(() => {
      vi.advanceTimersByTime(BASE_STEP_DELAY_MS * 5);
    }).not.toThrow();
  });

  it('synchronizes UI complexity panel, pseudocode lines, and custom input flow', () => {
    render(<App />);

    // Default Bubble Sort complexity
    expect(screen.getByTestId('best-case-complexity')).toHaveTextContent('O(n)');
    expect(screen.getByTestId('pseudocode-heading')).toHaveTextContent(
      /Pseudocode\s+—\s+Bubble Sort/i
    );
    expect(screen.getByTestId('pseudocode-line-1')).toHaveAttribute('data-active', 'true');

    // Switch to Selection Sort -> Best Case updates to O(n²)
    fireEvent.click(screen.getByTestId('algo-tab-selection'));
    expect(screen.getByTestId('best-case-complexity')).toHaveTextContent('O(n²)');
    expect(screen.getByTestId('pseudocode-heading')).toHaveTextContent(
      /Pseudocode\s+—\s+Selection Sort/i
    );

    // Step forward highlights line 2 (minIdx = i)
    fireEvent.click(screen.getByTestId('step-forward-btn'));
    expect(screen.getByTestId('pseudocode-line-2')).toHaveAttribute('data-active', 'true');

    // Step back restores line 1
    fireEvent.click(screen.getByTestId('step-back-btn'));
    expect(screen.getByTestId('pseudocode-line-1')).toHaveAttribute('data-active', 'true');

    // Custom input validation & application
    fireEvent.click(screen.getByTestId('custom-input-btn'));
    const input = screen.getByTestId('custom-array-input');
    fireEvent.change(input, { target: { value: '12, invalid' } });
    fireEvent.click(screen.getByTestId('apply-custom-array-btn'));
    expect(screen.getByTestId('custom-array-error')).toHaveTextContent(/Invalid token/i);

    fireEvent.change(input, { target: { value: '50, 10, 30' } });
    fireEvent.click(screen.getByTestId('apply-custom-array-btn'));
    expect(screen.queryByTestId('custom-input-drawer')).not.toBeInTheDocument();
    expect(screen.getByTestId('array-bar-0')).toHaveAttribute('data-bar-value', '50');
    expect(screen.getByTestId('array-bar-1')).toHaveAttribute('data-bar-value', '10');
    expect(screen.getByTestId('array-bar-2')).toHaveAttribute('data-bar-value', '30');
  });
});
