import { describe, expect, it } from 'vitest';
import {
  generateRandomArray,
  MAX_ARRAY_SIZE,
  MIN_RANDOM_SIZE,
  parseCustomArrayInput,
} from '../utils/arrayInput.js';

describe('Array Input Generation and Validation', () => {
  describe('generateRandomArray', () => {
    it('generates integer arrays within requested bounds', () => {
      const arr = generateRandomArray(12);
      expect(arr).toHaveLength(12);
      arr.forEach((n) => {
        expect(Number.isInteger(n)).toBe(true);
        expect(n).toBeGreaterThanOrEqual(10);
        expect(n).toBeLessThanOrEqual(98);
      });
    });

    it('clamps out-of-bound random sizes to [5, 30]', () => {
      expect(generateRandomArray(2)).toHaveLength(MIN_RANDOM_SIZE);
      expect(generateRandomArray(95)).toHaveLength(MAX_ARRAY_SIZE);
    });
  });

  describe('parseCustomArrayInput', () => {
    it('accepts valid comma-separated positive, negative, zero, and duplicate integers', () => {
      const res = parseCustomArrayInput(' 64, -28, 0, 64, 12, -999, 999 ');
      expect(res.ok).toBe(true);
      expect(res.values).toEqual([64, -28, 0, 64, 12, -999, 999]);
    });

    it('accepts single-element custom arrays', () => {
      const res = parseCustomArrayInput('42');
      expect(res.ok).toBe(true);
      expect(res.values).toEqual([42]);
    });

    it('accepts maximum 30 elements and rejects 31 elements', () => {
      const thirty = Array.from({ length: 30 }, (_, i) => i + 1).join(', ');
      expect(parseCustomArrayInput(thirty).ok).toBe(true);

      const thirtyOne = Array.from({ length: 31 }, (_, i) => i + 1).join(', ');
      const failed = parseCustomArrayInput(thirtyOne);
      expect(failed.ok).toBe(false);
      expect(failed.error).toMatch(/maximum of 30/i);
    });

    it('rejects empty strings and trailing or double commas', () => {
      expect(parseCustomArrayInput('').ok).toBe(false);
      expect(parseCustomArrayInput('   ').ok).toBe(false);
      expect(parseCustomArrayInput('12, , 34').ok).toBe(false);
      expect(parseCustomArrayInput('12, 34,').ok).toBe(false);
      expect(parseCustomArrayInput(',12, 34').ok).toBe(false);
    });

    it('rejects non-numeric tokens without silently modifying values', () => {
      const res = parseCustomArrayInput('14, hello, 28');
      expect(res.ok).toBe(false);
      expect(res.error).toMatch(/Invalid token "hello"/i);
    });

    it('rejects decimal numbers clearly', () => {
      const res = parseCustomArrayInput('10, 22.5, 30');
      expect(res.ok).toBe(false);
      expect(res.error).toMatch(/Decimal value "22\.5"/i);
    });

    it('rejects values outside the [-999, 999] visualization contract', () => {
      expect(parseCustomArrayInput('10, 1000, 20').ok).toBe(false);
      expect(parseCustomArrayInput('10, -1000, 20').ok).toBe(false);
    });
  });
});
