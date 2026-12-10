import { useCallback, useEffect, useMemo, useState } from 'react';
import { generateAlgorithmSteps } from '../algorithms/index.js';

export const BASE_STEP_DELAY_MS = 600;
export const MIN_SPEED = 0.5;
export const MAX_SPEED = 3;
export const DEFAULT_SPEED = 1.5;

/**
 * Deterministic event-driven playback hook for AlgoMotion sorting steps.
 * Guarantees single active timer, instant cleanup on algorithm/input changes,
 * and exact step-forward / step-back restoration.
 */
export function useSortingLab(initialAlgorithmId, initialArray) {
  const [algorithmId, setAlgorithmId] = useState(initialAlgorithmId);
  const [sourceArray, setSourceArray] = useState(() => [...initialArray]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(DEFAULT_SPEED);

  const steps = useMemo(
    () => generateAlgorithmSteps(algorithmId, sourceArray),
    [algorithmId, sourceArray]
  );

  const totalSteps = steps.length;
  const safeIndex = Math.min(currentStepIndex, Math.max(0, totalSteps - 1));
  const currentStep = steps[safeIndex];
  const isAtStart = safeIndex === 0;
  const isAtEnd = safeIndex >= totalSteps - 1;

  // Deterministic single-interval timer with automatic cleanup
  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    if (totalSteps <= 1) {
      setIsPlaying(false);
      return undefined;
    }

    const delayMs = Math.max(60, Math.round(BASE_STEP_DELAY_MS / speed));
    const intervalId = window.setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        const next = prev + 1;
        if (next >= totalSteps - 1) {
          setIsPlaying(false);
        }
        return next;
      });
    }, delayMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPlaying, speed, totalSteps, steps]);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  }, [totalSteps]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (totalSteps <= 1) {
      setIsPlaying(false);
      return;
    }
    setCurrentStepIndex((prev) => (prev >= totalSteps - 1 ? 0 : prev));
    setIsPlaying(true);
  }, [totalSteps]);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  }, []);

  const setSpeed = useCallback((nextSpeed) => {
    const parsed = Number(nextSpeed);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(MAX_SPEED, Math.max(MIN_SPEED, parsed));
    setSpeedState(Number(clamped.toFixed(2)));
  }, []);

  const selectAlgorithm = useCallback((nextAlgorithmId) => {
    setIsPlaying(false);
    setAlgorithmId(nextAlgorithmId);
    setCurrentStepIndex(0);
  }, []);

  const updateArray = useCallback((nextArray) => {
    setIsPlaying(false);
    setSourceArray([...nextArray]);
    setCurrentStepIndex(0);
  }, []);

  const progressPercent =
    totalSteps <= 1 ? 100 : Math.round((safeIndex / (totalSteps - 1)) * 100);

  return {
    algorithmId,
    sourceArray,
    steps,
    currentStep,
    currentStepIndex: safeIndex,
    totalSteps,
    progressPercent,
    isPlaying,
    isAtStart,
    isAtEnd,
    speed,
    stepForward,
    stepBack,
    play,
    pause,
    togglePlayPause,
    reset,
    setSpeed,
    selectAlgorithm,
    updateArray,
  };
}
