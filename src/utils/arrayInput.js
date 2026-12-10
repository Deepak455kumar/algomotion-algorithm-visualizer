export const MIN_RANDOM_SIZE = 5;
export const MAX_ARRAY_SIZE = 30;
export const MIN_CUSTOM_SIZE = 1;
export const DEFAULT_ARRAY_SIZE = 16;
export const MIN_VALUE = -999;
export const MAX_VALUE = 999;

export const INITIAL_SHOWCASE_ARRAY = Object.freeze([
  17, 93, 28, 64, 12, 76, 39, 55, 42, 67, 21, 88, 49, 73, 36, 90,
]);

/**
 * Generates a visually balanced random integer array of length 5..30.
 */
export function generateRandomArray(size = DEFAULT_ARRAY_SIZE, rng = Math.random) {
  const clampedSize = Math.max(
    MIN_RANDOM_SIZE,
    Math.min(MAX_ARRAY_SIZE, Math.round(Number(size) || DEFAULT_ARRAY_SIZE))
  );
  const minBarVal = 10;
  const maxBarVal = 98;
  const span = maxBarVal - minBarVal + 1;

  const result = [];
  for (let i = 0; i < clampedSize; i += 1) {
    result.push(minBarVal + Math.floor(rng() * span));
  }
  return result;
}

/**
 * Validates and parses comma-separated custom integer input without silently modifying invalid tokens.
 * Supports negative integers (-999..999), zero, duplicates, and single-element arrays (1..30 items).
 */
export function parseCustomArrayInput(rawInput) {
  if (typeof rawInput !== 'string' || rawInput.trim().length === 0) {
    return {
      ok: false,
      error: 'Please enter at least one whole integer (for example: 64, 28, 93, 12, 76, 39).',
    };
  }

  const segments = rawInput.split(',');

  if (segments.some((seg) => seg.trim().length === 0)) {
    return {
      ok: false,
      error: 'Empty value detected around a comma. Separate integers cleanly with single commas.',
    };
  }

  if (segments.length > MAX_ARRAY_SIZE) {
    return {
      ok: false,
      error: `Entered ${segments.length} numbers, exceeding the maximum of ${MAX_ARRAY_SIZE} items.`,
    };
  }

  const values = [];
  for (let idx = 0; idx < segments.length; idx += 1) {
    const token = segments[idx].trim();

    if (/^[+-]?\d*\.\d+$/.test(token) || /^-?\d+\.\d*$/.test(token)) {
      return {
        ok: false,
        error: `Decimal value "${token}" is not supported. Please enter whole integers only.`,
      };
    }

    if (!/^-?\d+$/.test(token)) {
      return {
        ok: false,
        error: `Invalid token "${token}". Enter comma-separated whole integers only.`,
      };
    }

    const parsed = Number(token);
    if (!Number.isSafeInteger(parsed) || parsed < MIN_VALUE || parsed > MAX_VALUE) {
      return {
        ok: false,
        error: `Value ${token} is outside the supported visualization range (${MIN_VALUE} to ${MAX_VALUE}).`,
      };
    }

    values.push(parsed);
  }

  if (values.length < MIN_CUSTOM_SIZE) {
    return {
      ok: false,
      error: 'Please provide at least one integer.',
    };
  }

  return {
    ok: true,
    values,
  };
}
