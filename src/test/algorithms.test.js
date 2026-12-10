import { describe, expect, it } from 'vitest';
import {
  ALGORITHMS,
  ALGORITHM_ORDER,
  generateAlgorithmSteps,
  generateBubbleSortSteps,
  generateInsertionSortSteps,
  generateSelectionSortSteps,
  searchAlgorithms,
} from '../algorithms/index.js';

function assertValidStepSequence(algorithmId, input, steps) {
  const validLines = new Set(ALGORITHMS[algorithmId].pseudocode.map((p) => p.line));
  const expectedSorted = [...input].sort((a, b) => a - b);

  expect(steps.length).toBeGreaterThanOrEqual(2);

  // Initial state preservation
  expect(steps[0].eventType).toBe('initial');
  expect([...steps[0].array]).toEqual(input);
  expect(steps[0].comparisons).toBe(0);
  expect(steps[0].swaps).toBe(0);
  expect(steps[0].shifts).toBe(0);

  let prevComparisons = 0;
  let prevSwaps = 0;
  let prevShifts = 0;

  steps.forEach((step, idx) => {
    expect(Object.isFrozen(step)).toBe(true);
    expect(Object.isFrozen(step.array)).toBe(true);
    expect(step.stepIndex).toBe(idx);
    expect(step.array.length).toBe(input.length);
    expect(validLines.has(step.pseudocodeLine)).toBe(true);
    expect(typeof step.title).toBe('string');
    expect(step.title.length).toBeGreaterThan(0);
    expect(typeof step.explanation).toBe('string');
    expect(step.explanation.length).toBeGreaterThan(0);

    // Counters must be monotonically non-decreasing
    expect(step.comparisons).toBeGreaterThanOrEqual(prevComparisons);
    expect(step.swaps).toBeGreaterThanOrEqual(prevSwaps);
    expect(step.shifts).toBeGreaterThanOrEqual(prevShifts);
    prevComparisons = step.comparisons;
    prevSwaps = step.swaps;
    prevShifts = step.shifts;

    // Every step must preserve the exact multiset permutation of input elements
    expect([...step.array].sort((a, b) => a - b)).toEqual(expectedSorted);
  });

  // Final sorted-state correctness
  const finalStep = steps[steps.length - 1];
  expect(finalStep.eventType).toBe('complete');
  expect([...finalStep.array]).toEqual(expectedSorted);
  expect([...finalStep.sortedIndices]).toEqual(input.map((_, i) => i));
}

describe('Core Sorting Algorithm Engine', () => {
  const datasets = [
    { name: 'random unsorted integers', values: [64, 28, 93, 12, 76, 39, 15] },
    { name: 'duplicate values', values: [42, 18, 42, 9, 18, 30, 9] },
    { name: 'already sorted array', values: [5, 12, 19, 27, 38, 50] },
    { name: 'reverse-sorted array', values: [90, 75, 60, 45, 30, 15] },
    { name: 'all identical values', values: [7, 7, 7, 7] },
    { name: 'single-element array', values: [42] },
    { name: 'negative and zero integers', values: [24, -15, 0, -40, 18, -15] },
  ];

  ALGORITHM_ORDER.forEach((algorithmId) => {
    describe(`${ALGORITHMS[algorithmId].name}`, () => {
      datasets.forEach(({ name, values }) => {
        it(`correctly sorts ${name} and emits valid immutable snapshots`, () => {
          const originalCopy = [...values];
          const steps = generateAlgorithmSteps(algorithmId, values);

          // Input array must never be mutated
          expect(values).toEqual(originalCopy);
          assertValidStepSequence(algorithmId, originalCopy, steps);
        });
      });
    });
  });

  describe('Exact Operation Counter Verification', () => {
    it('Bubble Sort terminates early in O(n) with n - 1 comparisons and 0 swaps on sorted input', () => {
      const sorted = [10, 20, 30, 40, 50];
      const steps = generateBubbleSortSteps(sorted);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(4);
      expect(finalStep.swaps).toBe(0);
      expect(steps.some((s) => s.eventType === 'early-exit')).toBe(true);
    });

    it('Bubble Sort performs n(n-1)/2 comparisons and swaps on strictly reverse-sorted input', () => {
      const reversed = [50, 40, 30, 20, 10];
      const steps = generateBubbleSortSteps(reversed);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(10);
      expect(finalStep.swaps).toBe(10);
      expect(steps.filter((s) => s.eventType === 'compare')).toHaveLength(10);
      expect(steps.filter((s) => s.eventType === 'swap')).toHaveLength(10);
    });

    it('Bubble Sort does not swap equal adjacent elements', () => {
      const equalPair = [15, 15, 30];
      const steps = generateBubbleSortSteps(equalPair);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(2);
      expect(finalStep.swaps).toBe(0);
    });

    it('Selection Sort always performs n(n-1)/2 comparisons and 0 swaps when already sorted', () => {
      const sorted = [10, 20, 30, 40];
      const steps = generateSelectionSortSteps(sorted);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(6);
      expect(finalStep.swaps).toBe(0);
      expect(steps.filter((s) => s.eventType === 'swap')).toHaveLength(0);
    });

    it('Selection Sort emits minimum updates and exact swap count on reverse-sorted input', () => {
      const reversed = [40, 30, 20, 10];
      const steps = generateSelectionSortSteps(reversed);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(6);
      expect(finalStep.swaps).toBe(2);
      expect(steps.some((s) => s.eventType === 'min-update')).toBe(true);
      expect([...finalStep.array]).toEqual([10, 20, 30, 40]);
    });

    it('Insertion Sort performs n - 1 comparisons and 0 shifts on sorted input', () => {
      const sorted = [10, 20, 30, 40];
      const steps = generateInsertionSortSteps(sorted);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(3);
      expect(finalStep.shifts).toBe(0);
      expect(finalStep.swaps).toBe(0);
    });

    it('Insertion Sort performs n(n-1)/2 comparisons and shifts on reverse-sorted input', () => {
      const reversed = [40, 30, 20, 10];
      const steps = generateInsertionSortSteps(reversed);
      const finalStep = steps[steps.length - 1];

      expect(finalStep.comparisons).toBe(6);
      expect(finalStep.shifts).toBe(6);
      expect(finalStep.swaps).toBe(0);
      expect(steps.filter((s) => s.eventType === 'shift')).toHaveLength(6);
      expect(steps.filter((s) => s.eventType === 'insert')).toHaveLength(3);
    });

    it('Single-element arrays perform 0 operations across all algorithms', () => {
      ALGORITHM_ORDER.forEach((id) => {
        const steps = generateAlgorithmSteps(id, [99]);
        const finalStep = steps[steps.length - 1];
        expect(finalStep.comparisons).toBe(0);
        expect(finalStep.swaps).toBe(0);
        expect(finalStep.shifts).toBe(0);
        expect([...finalStep.array]).toEqual([99]);
      });
    });
  });

  describe('Algorithm Search Helper', () => {
    it('finds implemented sorting algorithms by name and concept', () => {
      expect(searchAlgorithms('bubble').map((a) => a.id)).toEqual(['bubble']);
      expect(searchAlgorithms('Selection').map((a) => a.id)).toEqual(['selection']);
      expect(searchAlgorithms('shift').map((a) => a.id)).toEqual(['insertion']);
    });

    it('returns empty results for unimplemented algorithms or empty queries', () => {
      expect(searchAlgorithms('')).toEqual([]);
      expect(searchAlgorithms('dijkstra')).toEqual([]);
      expect(searchAlgorithms('quicksort')).toEqual([]);
    });
  });

  describe('Performance within MVP Bounds (5 to 30 items)', () => {
    it('generates worst-case 30-element step sequences in under 50ms per algorithm', () => {
      const worstCase30 = Array.from({ length: 30 }, (_, idx) => 300 - idx * 10);

      ALGORITHM_ORDER.forEach((id) => {
        const start = performance.now();
        const steps = generateAlgorithmSteps(id, worstCase30);
        const elapsedMs = performance.now() - start;

        expect(elapsedMs).toBeLessThan(50);
        expect(steps[steps.length - 1].eventType).toBe('complete');
        expect([...steps[steps.length - 1].array]).toEqual(
          [...worstCase30].sort((a, b) => a - b)
        );
      });
    });
  });
});
