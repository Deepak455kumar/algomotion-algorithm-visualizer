import { createSnapshot, rangeIndices } from './snapshot.js';

/**
 * Standard In-Place Selection Sort.
 * Best Case: O(n²) | Average Case: O(n²) | Worst Case: O(n²) | Auxiliary Space: O(1)
 */
export function generateSelectionSortSteps(inputArray) {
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
        ? 'An array with fewer than 2 elements requires no selection passes.'
        : 'Selection Sort divides the array into a sorted prefix and an unsorted suffix, repeatedly finding the minimum unsorted element and placing it next.',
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
      title: 'Selection Sort Complete',
      explanation:
        n === 1
          ? `Single-element array [${arr[0]}] is already sorted in ascending order with 0 comparisons and 0 swaps.`
          : 'Array is sorted.',
      pseudocodeLine: 7,
      sortedIndices: n === 1 ? [0] : [],
      comparisons: 0,
      swaps: 0,
      shifts: 0,
    });
    return Object.freeze(steps);
  }

  for (let i = 0; i <= n - 2; i += 1) {
    let minIdx = i;

    emit({
      array: arr,
      eventType: 'select',
      eventLabel: 'Select target index',
      title: `Selecting index ${i} (initial min: ${arr[minIdx]})`,
      explanation: `Starting pass ${i + 1} at index ${i}. Assuming ${arr[minIdx]} at index ${i} is the current minimum for unsorted range [${i}..${n - 1}].`,
      pseudocodeLine: 2,
      selectedIndices: [i],
      sortedIndices: [...sortedSet],
      comparisons,
      swaps,
      shifts: 0,
    });

    for (let j = i + 1; j <= n - 1; j += 1) {
      const candidateVal = arr[j];
      const currentMinVal = arr[minIdx];
      comparisons += 1;
      const isSmaller = candidateVal < currentMinVal;

      emit({
        array: arr,
        eventType: 'compare',
        eventLabel: 'Comparison step',
        title: `Comparing ${candidateVal} and ${currentMinVal}`,
        explanation: isSmaller
          ? `Comparing ${candidateVal} (index ${j}) with current minimum ${currentMinVal} (index ${minIdx}). Since ${candidateVal} is smaller, a new minimum is found.`
          : `Comparing ${candidateVal} (index ${j}) with current minimum ${currentMinVal} (index ${minIdx}). ${currentMinVal} remains the minimum value.`,
        pseudocodeLine: 4,
        comparingIndices: [j, minIdx],
        selectedIndices: [i],
        sortedIndices: [...sortedSet],
        comparisons,
        swaps,
        shifts: 0,
      });

      if (isSmaller) {
        minIdx = j;
        emit({
          array: arr,
          eventType: 'min-update',
          eventLabel: 'Minimum updated',
          title: `New minimum: ${arr[minIdx]} at index ${minIdx}`,
          explanation: `Selection Sort found ${arr[minIdx]} at index ${minIdx} as the minimum value for the current unsorted section.`,
          pseudocodeLine: 5,
          selectedIndices: [i, minIdx],
          sortedIndices: [...sortedSet],
          comparisons,
          swaps,
          shifts: 0,
        });
      }
    }

    if (minIdx !== i) {
      const originalAtI = arr[i];
      const minValue = arr[minIdx];
      arr[i] = minValue;
      arr[minIdx] = originalAtI;
      swaps += 1;
      sortedSet.add(i);
      if (i === n - 2) {
        sortedSet.add(n - 1);
      }

      emit({
        array: arr,
        eventType: 'swap',
        eventLabel: 'Swap step',
        title: `Swapping ${originalAtI} and ${minValue}`,
        explanation: `Swapped minimum value ${minValue} (index ${minIdx}) with ${originalAtI} (index ${i}). Sorted prefix is now [0..${i === n - 2 ? n - 1 : i}].`,
        pseudocodeLine: 7,
        swappedIndices: [i, minIdx],
        sortedIndices: [...sortedSet],
        comparisons,
        swaps,
        shifts: 0,
      });
    } else {
      sortedSet.add(i);
      if (i === n - 2) {
        sortedSet.add(n - 1);
      }

      emit({
        array: arr,
        eventType: 'sorted',
        eventLabel: 'Sorted prefix updated',
        title: `${arr[i]} remains at index ${i}`,
        explanation: `${arr[i]} at index ${i} is already the minimum of the unsorted section, so no swap occurs. Sorted prefix is now [0..${i === n - 2 ? n - 1 : i}].`,
        pseudocodeLine: 6,
        selectedIndices: [i],
        sortedIndices: [...sortedSet],
        comparisons,
        swaps,
        shifts: 0,
      });
    }
  }

  emit({
    array: arr,
    eventType: 'complete',
    eventLabel: 'Completed',
    title: 'Selection Sort Complete',
    explanation: `All ${n} elements are sorted in ascending order after ${comparisons} ${comparisons === 1 ? 'comparison' : 'comparisons'} and ${swaps} ${swaps === 1 ? 'swap' : 'swaps'}.`,
    pseudocodeLine: 7,
    sortedIndices: rangeIndices(0, n - 1),
    comparisons,
    swaps,
    shifts: 0,
  });

  return Object.freeze(steps);
}
