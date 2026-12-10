/**
 * Creates a deeply immutable step snapshot for deterministic playback.
 */
export function createSnapshot(raw, stepIndex) {
  const activeKey = raw.activeKey
    ? Object.freeze({ ...raw.activeKey })
    : null;

  return Object.freeze({
    stepIndex,
    array: Object.freeze([...raw.array]),
    eventType: raw.eventType,
    eventLabel: raw.eventLabel,
    title: raw.title,
    explanation: raw.explanation,
    pseudocodeLine: raw.pseudocodeLine,
    comparingIndices: Object.freeze([...(raw.comparingIndices || [])]),
    swappedIndices: Object.freeze([...(raw.swappedIndices || [])]),
    shiftedIndices: Object.freeze([...(raw.shiftedIndices || [])]),
    selectedIndices: Object.freeze([...(raw.selectedIndices || [])]),
    sortedIndices: Object.freeze([...(raw.sortedIndices || [])]),
    activeKey,
    comparisons: raw.comparisons ?? 0,
    swaps: raw.swaps ?? 0,
    shifts: raw.shifts ?? 0,
  });
}

export function rangeIndices(start, endInclusive) {
  const result = [];
  for (let idx = start; idx <= endInclusive; idx += 1) {
    result.push(idx);
  }
  return result;
}
