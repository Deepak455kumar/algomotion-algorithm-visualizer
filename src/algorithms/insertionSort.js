import { createSnapshot, rangeIndices } from './snapshot.js';

/**
 * Standard In-Place Insertion Sort.
 * Best Case: O(n) | Average Case: O(n²) | Worst Case: O(n²) | Auxiliary Space: O(1)
 */
export function generateInsertionSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const steps = [];
  const emit = (raw) => {
    steps.push(createSnapshot(raw, steps.length));
  };
  let comparisons = 0;
  let shifts = 0;

  emit({
    array: arr,
    eventType: 'initial',
    eventLabel: 'Initial state',
    title: n === 0 ? 'Empty array' : `Ready to sort ${n} ${n === 1 ? 'element' : 'elements'}`,
    explanation:
      n <= 1
        ? 'An array with fewer than 2 elements is already sorted.'
        : 'Insertion Sort grows a sorted prefix from left to right by picking each next key and shifting larger sorted items one slot right.',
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
      title: 'Insertion Sort Complete',
      explanation:
        n === 1
          ? `Single-element array [${arr[0]}] is already sorted in ascending order with 0 comparisons and 0 shifts.`
          : 'Array is sorted.',
      pseudocodeLine: 6,
      sortedIndices: n === 1 ? [0] : [],
      comparisons: 0,
      swaps: 0,
      shifts: 0,
    });
    return Object.freeze(steps);
  }

  for (let i = 1; i <= n - 1; i += 1) {
    const key = arr[i];
    let j = i - 1;

    emit({
      array: arr,
      eventType: 'select',
      eventLabel: 'Select key',
      title: `Selected key ${key} at index ${i}`,
      explanation: `Selected key ${key} from index ${i} to insert into sorted prefix [0..${i - 1}].`,
      pseudocodeLine: 2,
      selectedIndices: [i],
      sortedIndices: rangeIndices(0, i - 1),
      activeKey: { value: key, originIndex: i, targetIndex: i },
      comparisons,
      swaps: 0,
      shifts,
    });

    while (j >= 0) {
      const leftVal = arr[j];
      comparisons += 1;
      const shouldShift = leftVal > key;

      emit({
        array: arr,
        eventType: 'compare',
        eventLabel: 'Comparison step',
        title: `Comparing ${leftVal} and key ${key}`,
        explanation: shouldShift
          ? `Comparing ${leftVal} (index ${j}) with key ${key}. Since ${leftVal} is larger than ${key}, ${leftVal} will shift right.`
          : `Comparing ${leftVal} (index ${j}) with key ${key}. Since ${leftVal} is ${leftVal === key ? 'equal to' : 'smaller than'} ${key}, shifting stops here.`,
        pseudocodeLine: 3,
        comparingIndices: [j],
        selectedIndices: [j + 1],
        sortedIndices: rangeIndices(0, i - 1),
        activeKey: { value: key, originIndex: i, targetIndex: j + 1 },
        comparisons,
        swaps: 0,
        shifts,
      });

      if (!shouldShift) {
        break;
      }

      arr[j + 1] = leftVal;
      arr[j] = key;
      shifts += 1;

      emit({
        array: arr,
        eventType: 'shift',
        eventLabel: 'Shift step',
        title: `Shifting ${leftVal} to index ${j + 1}`,
        explanation: `Insertion Sort shifts ${leftVal} to the right (index ${j} to ${j + 1}) to make space for ${key}.`,
        pseudocodeLine: 4,
        shiftedIndices: [j + 1],
        selectedIndices: [j],
        sortedIndices: rangeIndices(0, i),
        activeKey: { value: key, originIndex: i, targetIndex: j },
        comparisons,
        swaps: 0,
        shifts,
      });

      j -= 1;
    }

    const insertPos = j + 1;
    arr[insertPos] = key;

    emit({
      array: arr,
      eventType: 'insert',
      eventLabel: 'Key insertion',
      title: `Inserted key ${key} at index ${insertPos}`,
      explanation:
        insertPos === i
          ? `Key ${key} stays at index ${i} because the sorted prefix [0..${i - 1}] already contains values less than or equal to ${key}.`
          : `Inserted key ${key} into open slot ${insertPos}. Sorted prefix now covers [0..${i}].`,
      pseudocodeLine: 6,
      selectedIndices: [insertPos],
      sortedIndices: rangeIndices(0, i),
      activeKey: null,
      comparisons,
      swaps: 0,
      shifts,
    });
  }

  emit({
    array: arr,
    eventType: 'complete',
    eventLabel: 'Completed',
    title: 'Insertion Sort Complete',
    explanation: `All ${n} elements are sorted in ascending order after ${comparisons} ${comparisons === 1 ? 'comparison' : 'comparisons'} and ${shifts} ${shifts === 1 ? 'shift' : 'shifts'} (0 swaps).`,
    pseudocodeLine: 6,
    sortedIndices: rangeIndices(0, n - 1),
    activeKey: null,
    comparisons,
    swaps: 0,
    shifts,
  });

  return Object.freeze(steps);
}
