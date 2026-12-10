import { createSnapshot, rangeIndices } from './snapshot.js';

/**
 * Optimized Bubble Sort with early termination when a full pass performs no swaps.
 * Best Case: O(n) | Average Case: O(n²) | Worst Case: O(n²) | Auxiliary Space: O(1)
 */
export function generateBubbleSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const steps = [];
  const emit = (raw) => {
    steps.push(createSnapshot(raw, steps.length));
  };
  const sortedSet = new Set();
  let comparisons = 0;
  let swaps = 0;

  emit({
    array: arr,
    eventType: 'initial',
    eventLabel: 'Initial state',
    title: n === 0 ? 'Empty array' : `Ready to sort ${n} ${n === 1 ? 'element' : 'elements'}`,
    explanation:
      n <= 1
        ? 'An array with fewer than 2 elements requires no comparisons or swaps.'
        : 'Optimized Bubble Sort repeatedly steps through adjacent pairs, bubbling larger values right and stopping early if a pass makes zero swaps.',
    pseudocodeLine: 1,
    sortedIndices: [],
    comparisons: 0,
    swaps: 0,
    shifts: 0,
  });

  if (n <= 1) {
    emit({
      array: arr,
      eventType: 'complete',
      eventLabel: 'Completed',
      title: 'Bubble Sort Complete',
      explanation:
        n === 1
          ? `Single-element array [${arr[0]}] is already sorted in ascending order with 0 comparisons and 0 swaps.`
          : 'Array is sorted.',
      pseudocodeLine: 6,
      sortedIndices: n === 1 ? [0] : [],
      comparisons: 0,
      swaps: 0,
      shifts: 0,
    });
    return Object.freeze(steps);
  }

  for (let i = 0; i <= n - 2; i += 1) {
    let swappedInPass = false;

    for (let j = 0; j <= n - 2 - i; j += 1) {
      const leftVal = arr[j];
      const rightVal = arr[j + 1];
      comparisons += 1;

      const needsSwap = leftVal > rightVal;
      let compareExplanation;
      if (needsSwap) {
        compareExplanation = `Comparing ${leftVal} and ${rightVal} at indices ${j} and ${j + 1}. Since ${leftVal} is larger, the values must be swapped.`;
      } else if (leftVal === rightVal) {
        compareExplanation = `Comparing ${leftVal} and ${rightVal} at indices ${j} and ${j + 1}. Since both values are equal, no swap is required (preserving stability).`;
      } else {
        compareExplanation = `Comparing ${leftVal} and ${rightVal} at indices ${j} and ${j + 1}. Since ${leftVal} is smaller, no swap is required.`;
      }

      emit({
        array: arr,
        eventType: 'compare',
        eventLabel: 'Comparison step',
        title: `Comparing ${leftVal} and ${rightVal}`,
        explanation: compareExplanation,
        pseudocodeLine: 4,
        comparingIndices: [j, j + 1],
        sortedIndices: [...sortedSet],
        comparisons,
        swaps,
        shifts: 0,
      });

      if (needsSwap) {
        arr[j] = rightVal;
        arr[j + 1] = leftVal;
        swaps += 1;
        swappedInPass = true;

        emit({
          array: arr,
          eventType: 'swap',
          eventLabel: 'Swap step',
          title: `Swapping ${leftVal} and ${rightVal}`,
          explanation: `Swapped ${leftVal} and ${rightVal} at indices ${j} and ${j + 1} so ${leftVal} moves right toward its sorted position.`,
          pseudocodeLine: 5,
          swappedIndices: [j, j + 1],
          sortedIndices: [...sortedSet],
          comparisons,
          swaps,
          shifts: 0,
        });
      }
    }

    const settledIndex = n - 1 - i;
    sortedSet.add(settledIndex);

    if (!swappedInPass) {
      const allIndices = rangeIndices(0, n - 1);
      allIndices.forEach((idx) => sortedSet.add(idx));

      emit({
        array: arr,
        eventType: 'early-exit',
        eventLabel: 'Early termination',
        title: `Pass ${i + 1} had 0 swaps — stopping early`,
        explanation: `Pass ${i + 1} finished without any swaps. Every adjacent pair is already in ascending order, so Bubble Sort terminates early.`,
        pseudocodeLine: 6,
        sortedIndices: [...sortedSet],
        comparisons,
        swaps,
        shifts: 0,
      });
      break;
    }

    if (i === n - 2) {
      sortedSet.add(0);
    }

    emit({
      array: arr,
      eventType: 'pass-complete',
      eventLabel: 'Pass completed',
      title: `Pass ${i + 1} complete — ${arr[settledIndex]} locked in`,
      explanation: `Pass ${i + 1} placed ${arr[settledIndex]} in its final sorted position at index ${settledIndex}.`,
      pseudocodeLine: 6,
      sortedIndices: [...sortedSet],
      comparisons,
      swaps,
      shifts: 0,
    });
  }

  emit({
    array: arr,
    eventType: 'complete',
    eventLabel: 'Completed',
    title: 'Bubble Sort Complete',
    explanation: `All ${n} elements are sorted in ascending order after ${comparisons} ${comparisons === 1 ? 'comparison' : 'comparisons'} and ${swaps} ${swaps === 1 ? 'swap' : 'swaps'}.`,
    pseudocodeLine: 6,
    sortedIndices: rangeIndices(0, n - 1),
    comparisons,
    swaps,
    shifts: 0,
  });

  return Object.freeze(steps);
}
