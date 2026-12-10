export const ALGORITHM_ORDER = Object.freeze(['bubble', 'selection', 'insertion']);

export const ALGORITHMS = Object.freeze({
  bubble: Object.freeze({
    id: 'bubble',
    name: 'Bubble Sort',
    shortName: 'Bubble',
    tagline: 'Adjacent comparison and swapping with early-pass termination',
    complexity: Object.freeze({
      summaryTime: 'O(n²)',
      space: 'O(1)',
      best: 'O(n)',
      bestLabel: 'Best Case',
      bestNote: 'already sorted',
      average: 'O(n²)',
      averageLabel: 'Average Case',
      averageNote: 'random order',
      worst: 'O(n²)',
      worstLabel: 'Worst Case',
      worstNote: 'reverse order',
    }),
    properties: Object.freeze({
      stable: true,
      inPlace: true,
      adaptive: true,
      mechanism: 'Adjacent comparisons & swaps',
    }),
    pseudocode: Object.freeze([
      {
        line: 1,
        indent: 0,
        tokens: [
          { type: 'kw', text: 'for ' },
          { type: 'plain', text: 'i = ' },
          { type: 'num', text: '0' },
          { type: 'kw', text: ' to ' },
          { type: 'plain', text: 'n - ' },
          { type: 'num', text: '2' },
          { type: 'plain', text: ':' },
        ],
      },
      {
        line: 2,
        indent: 1,
        tokens: [
          { type: 'plain', text: 'swapped = ' },
          { type: 'kw', text: 'false' },
        ],
      },
      {
        line: 3,
        indent: 1,
        tokens: [
          { type: 'kw', text: 'for ' },
          { type: 'plain', text: 'j = ' },
          { type: 'num', text: '0' },
          { type: 'kw', text: ' to ' },
          { type: 'plain', text: 'n - ' },
          { type: 'num', text: '2' },
          { type: 'plain', text: ' - i:' },
        ],
      },
      {
        line: 4,
        indent: 2,
        tokens: [
          { type: 'kw', text: 'if ' },
          { type: 'plain', text: 'arr[j] > arr[j + ' },
          { type: 'num', text: '1' },
          { type: 'plain', text: ']:' },
        ],
      },
      {
        line: 5,
        indent: 3,
        tokens: [
          { type: 'fn', text: 'swap' },
          { type: 'plain', text: '(arr[j], arr[j + ' },
          { type: 'num', text: '1' },
          { type: 'plain', text: ']); swapped = ' },
          { type: 'kw', text: 'true' },
        ],
      },
      {
        line: 6,
        indent: 1,
        tokens: [
          { type: 'kw', text: 'if not ' },
          { type: 'plain', text: 'swapped: ' },
          { type: 'kw', text: 'break' },
        ],
      },
    ]),
    education: Object.freeze({
      howItWorks:
        'Optimized Bubble Sort scans adjacent pairs from left to right. Whenever a left element is strictly greater than its right neighbor, the two swap places, causing the largest unsorted value to "bubble" to the end of that pass. A boolean flag checks whether any swap happened; if a pass finishes with zero swaps, the array is guaranteed sorted and execution terminates immediately.',
      whenUseful:
        'Ideal for teaching loop invariants, stability, and early-exit optimizations, or quickly verifying whether a small list is already sorted in O(n) time.',
      strengths: Object.freeze([
        'Detects already-sorted arrays in O(n) time using the swapped flag.',
        'Stable: equal elements never cross each other because swaps only occur on strict >.',
        'In-place with O(1) auxiliary memory.',
      ]),
      limitations: Object.freeze([
        'O(n²) comparisons and swaps on random or reverse-sorted inputs.',
        'Performs many adjacent writes compared to Selection or Insertion Sort.',
      ]),
      example:
        'On [5, 1, 4, 2], Pass 1 swaps (5,1), (5,4), and (5,2) to produce [1, 4, 2, 5] locking 5 at index 3. Pass 2 swaps (4,2) to produce [1, 2, 4, 5] locking 4 at index 2. Pass 3 checks (1,2) with 0 swaps and stops early.',
    }),
    searchKeywords: Object.freeze([
      'bubble sort',
      'adjacent swap',
      'early termination',
      'stable',
      'in-place',
      'o(n) best case',
      'exchange sort',
    ]),
  }),

  selection: Object.freeze({
    id: 'selection',
    name: 'Selection Sort',
    shortName: 'Selection',
    tagline: 'Repeated minimum discovery across the unsorted suffix with minimal swaps',
    complexity: Object.freeze({
      summaryTime: 'O(n²)',
      space: 'O(1)',
      best: 'O(n²)',
      bestLabel: 'Best Case',
      bestNote: 'already sorted',
      average: 'O(n²)',
      averageLabel: 'Average Case',
      averageNote: 'random order',
      worst: 'O(n²)',
      worstLabel: 'Worst Case',
      worstNote: 'reverse order',
    }),
    properties: Object.freeze({
      stable: false,
      inPlace: true,
      adaptive: false,
      mechanism: 'Minimum scan & single pass swap',
    }),
    pseudocode: Object.freeze([
      {
        line: 1,
        indent: 0,
        tokens: [
          { type: 'kw', text: 'for ' },
          { type: 'plain', text: 'i = ' },
          { type: 'num', text: '0' },
          { type: 'kw', text: ' to ' },
          { type: 'plain', text: 'n - ' },
          { type: 'num', text: '2' },
          { type: 'plain', text: ':' },
        ],
      },
      {
        line: 2,
        indent: 1,
        tokens: [{ type: 'plain', text: 'minIdx = i' }],
      },
      {
        line: 3,
        indent: 1,
        tokens: [
          { type: 'kw', text: 'for ' },
          { type: 'plain', text: 'j = i + ' },
          { type: 'num', text: '1' },
          { type: 'kw', text: ' to ' },
          { type: 'plain', text: 'n - ' },
          { type: 'num', text: '1' },
          { type: 'plain', text: ':' },
        ],
      },
      {
        line: 4,
        indent: 2,
        tokens: [
          { type: 'kw', text: 'if ' },
          { type: 'plain', text: 'arr[j] < arr[minIdx]:' },
        ],
      },
      {
        line: 5,
        indent: 3,
        tokens: [{ type: 'plain', text: 'minIdx = j' }],
      },
      {
        line: 6,
        indent: 1,
        tokens: [
          { type: 'kw', text: 'if ' },
          { type: 'plain', text: 'minIdx != i:' },
        ],
      },
      {
        line: 7,
        indent: 2,
        tokens: [
          { type: 'fn', text: 'swap' },
          { type: 'plain', text: '(arr[i], arr[minIdx])' },
        ],
      },
    ]),
    education: Object.freeze({
      howItWorks:
        'Selection Sort partitions the array into a sorted left prefix and an unsorted right suffix. On pass i, it scans every remaining element from i + 1 to n - 1 to locate the smallest value (minIdx), then performs at most one swap to place that minimum at index i.',
      whenUseful:
        'Helpful for small datasets when memory writes or swap operations are significantly more expensive than read comparisons, since it performs at most n - 1 swaps.',
      strengths: Object.freeze([
        'At most n - 1 swaps regardless of input distribution.',
        'Predictable comparison count: always n(n - 1) / 2 comparisons.',
        'In-place execution requiring O(1) auxiliary space.',
      ]),
      limitations: Object.freeze([
        'Always takes O(n²) comparisons even when the array is already sorted.',
        'Not stable in standard swap form: a long-distance swap can move an equal item past its twin (e.g., [4a, 4b, 1] becomes [1, 4b, 4a]).',
      ]),
      example:
        'On [29, 10, 14, 37], Pass 1 scans all four numbers, picks 10 as the minimum, and swaps 29 with 10 -> [10, 29, 14, 37]. Pass 2 scans [29, 14, 37], picks 14, and swaps -> [10, 14, 29, 37]. Pass 3 sees 29 <= 37 and performs no swap.',
    }),
    searchKeywords: Object.freeze([
      'selection sort',
      'minimum',
      'minidx',
      'minimal swaps',
      'in-place',
      'unstable',
      'o(n2)',
    ]),
  }),

  insertion: Object.freeze({
    id: 'insertion',
    name: 'Insertion Sort',
    shortName: 'Insertion',
    tagline: 'Incremental sorted prefix expansion via element shifting and key insertion',
    complexity: Object.freeze({
      summaryTime: 'O(n²)',
      space: 'O(1)',
      best: 'O(n)',
      bestLabel: 'Best Case',
      bestNote: 'already sorted',
      average: 'O(n²)',
      averageLabel: 'Average Case',
      averageNote: 'random order',
      worst: 'O(n²)',
      worstLabel: 'Worst Case',
      worstNote: 'reverse order',
    }),
    properties: Object.freeze({
      stable: true,
      inPlace: true,
      adaptive: true,
      mechanism: 'Key extraction & right-shifting',
    }),
    pseudocode: Object.freeze([
      {
        line: 1,
        indent: 0,
        tokens: [
          { type: 'kw', text: 'for ' },
          { type: 'plain', text: 'i = ' },
          { type: 'num', text: '1' },
          { type: 'kw', text: ' to ' },
          { type: 'plain', text: 'n - ' },
          { type: 'num', text: '1' },
          { type: 'plain', text: ':' },
        ],
      },
      {
        line: 2,
        indent: 1,
        tokens: [
          { type: 'plain', text: 'key = arr[i]; j = i - ' },
          { type: 'num', text: '1' },
        ],
      },
      {
        line: 3,
        indent: 1,
        tokens: [
          { type: 'kw', text: 'while ' },
          { type: 'plain', text: 'j >= ' },
          { type: 'num', text: '0' },
          { type: 'kw', text: ' and ' },
          { type: 'plain', text: 'arr[j] > key:' },
        ],
      },
      {
        line: 4,
        indent: 2,
        tokens: [
          { type: 'plain', text: 'arr[j + ' },
          { type: 'num', text: '1' },
          { type: 'plain', text: '] = arr[j]' },
        ],
      },
      {
        line: 5,
        indent: 2,
        tokens: [
          { type: 'plain', text: 'j = j - ' },
          { type: 'num', text: '1' },
        ],
      },
      {
        line: 6,
        indent: 1,
        tokens: [
          { type: 'plain', text: 'arr[j + ' },
          { type: 'num', text: '1' },
          { type: 'plain', text: '] = key' },
        ],
      },
    ]),
    education: Object.freeze({
      howItWorks:
        'Insertion Sort works like arranging playing cards in your hand. Starting at index 1, it stores arr[i] in a temporary key variable, shifts every strictly larger value in the sorted prefix [0..i-1] one slot to the right, and writes key into the vacated position.',
      whenUseful:
        'Fast and practical for small arrays, nearly sorted streams, and as the base-case finisher inside hybrid production sorts such as Timsort and Introsort.',
      strengths: Object.freeze([
        'Adaptive: runs in O(n) time when input is already or nearly sorted.',
        'Stable: stops shifting when encountering an equal value (arr[j] <= key).',
        'In-place O(1) auxiliary space and low constant overhead via single-assignment shifts.',
      ]),
      limitations: Object.freeze([
        'Degrades to O(n²) comparisons and shifts on reverse-sorted arrays.',
        'Not suitable on its own for large randomly ordered datasets.',
      ]),
      example:
        'On [8, 3, 5], i=1 selects key=3, shifts 8 to index 1, and inserts 3 at index 0 -> [3, 8, 5]. Next, i=2 selects key=5, shifts 8 to index 2, sees 3 <= 5, and inserts 5 at index 1 -> [3, 5, 8].',
    }),
    searchKeywords: Object.freeze([
      'insertion sort',
      'shift',
      'key insertion',
      'nearly sorted',
      'adaptive',
      'stable',
      'in-place',
      'o(n) best case',
    ]),
  }),
});

export function searchAlgorithms(query) {
  const normalized = (query || '').trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  return ALGORITHM_ORDER.map((id) => ALGORITHMS[id]).filter((algo) => {
    if (algo.name.toLowerCase().includes(normalized)) return true;
    if (algo.tagline.toLowerCase().includes(normalized)) return true;
    return algo.searchKeywords.some((kw) => kw.includes(normalized));
  });
}
