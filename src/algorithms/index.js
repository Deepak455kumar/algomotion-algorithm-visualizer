import { generateBubbleSortSteps } from './bubbleSort.js';
import { generateSelectionSortSteps } from './selectionSort.js';
import { generateInsertionSortSteps } from './insertionSort.js';
import { ALGORITHMS, ALGORITHM_ORDER, searchAlgorithms } from './algorithmCatalog.js';

export function generateAlgorithmSteps(algorithmId, inputArray) {
  switch (algorithmId) {
    case 'bubble':
      return generateBubbleSortSteps(inputArray);
    case 'selection':
      return generateSelectionSortSteps(inputArray);
    case 'insertion':
      return generateInsertionSortSteps(inputArray);
    default:
      throw new Error(`Unsupported algorithm id: ${algorithmId}`);
  }
}

export {
  ALGORITHMS,
  ALGORITHM_ORDER,
  searchAlgorithms,
  generateBubbleSortSteps,
  generateSelectionSortSteps,
  generateInsertionSortSteps,
};
