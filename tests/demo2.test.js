import {
  calculateAverage,
  findMedian,
  calculateVariance,
  findMode,
  calculateRange,
} from "../problems/demo2.js";

describe("calculateAverage", () => {
  test("should calculate average of positive numbers", () => {
    expect(calculateAverage([1, 2, 3, 4, 5])).toBe(3);
  });

  test("should handle empty array", () => {
    expect(calculateAverage([])).toBe(0);
  });

  test("should handle null input", () => {
    expect(calculateAverage(null)).toBe(0);
  });

  test("should handle undefined input", () => {
    expect(calculateAverage(undefined)).toBe(0);
  });

  test("should handle negative numbers", () => {
    expect(calculateAverage([-1, -2, -3])).toBe(-2);
  });

  test("should handle decimal numbers", () => {
    expect(calculateAverage([1.5, 2.5, 3.5])).toBe(2.5);
  });

  test("should handle single element", () => {
    expect(calculateAverage([42])).toBe(42);
  });

  test("should handle zeros", () => {
    expect(calculateAverage([0, 0, 0, 0])).toBe(0);
  });
});

describe("findMedian", () => {
  test("should find median of odd-length array", () => {
    expect(findMedian([1, 2, 3, 4, 5])).toBe(3);
  });

  test("should find median of even-length array", () => {
    expect(findMedian([1, 2, 3, 4])).toBe(2.5);
  });

  test("should handle unsorted array", () => {
    expect(findMedian([5, 1, 3, 2, 4])).toBe(3);
  });

  test("should handle array with negative numbers that need sorting", () => {
    expect(findMedian([10, -5, 3, -2, 7])).toBe(3);
  });

  test("should handle empty array", () => {
    expect(findMedian([])).toBeUndefined();
  });

  test("should handle null input", () => {
    expect(findMedian(null)).toBeUndefined();
  });

  test("should handle single element", () => {
    expect(findMedian([42])).toBe(42);
  });

  test("should handle two elements", () => {
    expect(findMedian([10, 20])).toBe(15);
  });

  test("should correctly sort numbers (not lexicographically)", () => {
    expect(findMedian([100, 10, 20, 30, 40])).toBe(30);
  });

  test("should handle negative numbers", () => {
    expect(findMedian([-5, -1, -3, -2, -4])).toBe(-3);
  });
});

describe("calculateVariance", () => {
  test("should calculate variance correctly", () => {
    expect(calculateVariance([2, 4, 4, 4, 5, 5, 7, 9])).toBe(4);
  });

  test("should return 0 for empty array", () => {
    expect(calculateVariance([])).toBe(0);
  });

  test("should return 0 for null input", () => {
    expect(calculateVariance(null)).toBe(0);
  });

  test("should return 0 for single element", () => {
    expect(calculateVariance([5])).toBe(0);
  });

  test("should return 0 for array with same values", () => {
    expect(calculateVariance([3, 3, 3, 3])).toBe(0);
  });

  test("should handle negative numbers correctly", () => {
    expect(calculateVariance([-2, -1, 0, 1, 2])).toBe(2);
  });

  test("should calculate variance with decimal result", () => {
    expect(calculateVariance([1, 2, 3])).toBeCloseTo(0.6667, 4);
  });

  test("should calculate variance for two values", () => {
    expect(calculateVariance([4, 6])).toBe(1);
  });

  test("should handle larger variance correctly", () => {
    expect(calculateVariance([1, 9])).toBe(16);
  });

  test("should handle mixed positive and negative numbers", () => {
    expect(calculateVariance([-5, 0, 5])).toBeCloseTo(16.6667, 4);
  });
});

describe("findMode", () => {
  test("should find mode in array with one clear mode", () => {
    expect(findMode([1, 2, 2, 3, 4])).toBe(2);
  });

  test("should return first mode when multiple exist", () => {
    expect(findMode([1, 1, 2, 2, 3])).toBe(1);
  });

  test("should handle array with all same values", () => {
    expect(findMode([5, 5, 5, 5])).toBe(5);
  });

  test("should handle array with all unique values", () => {
    expect(findMode([1, 2, 3, 4, 5])).toBe(1);
  });

  test("should handle empty array", () => {
    expect(findMode([])).toBeUndefined();
  });

  test("should handle null input", () => {
    expect(findMode(null)).toBeUndefined();
  });

  test("should handle negative numbers", () => {
    expect(findMode([-1, -1, -2, -3])).toBe(-1);
  });

  test("should handle operator precedence correctly", () => {
    expect(findMode([1, 1, 2, 2, 2])).toBe(2);
  });

  test("should handle string keys properly", () => {
    expect(findMode([10, 10, 20, 30, 30, 30])).toBe(30);
  });
});

describe("calculateRange", () => {
  test("should calculate range correctly", () => {
    expect(calculateRange([1, 2, 3, 4, 5])).toBe(4);
  });

  test("should handle unsorted array", () => {
    expect(calculateRange([5, 1, 3, 2, 4])).toBe(4);
  });

  test("should handle negative numbers", () => {
    expect(calculateRange([-5, -1, 3, 7])).toBe(12);
  });

  test("should handle array with same values", () => {
    expect(calculateRange([5, 5, 5, 5])).toBe(0);
  });

  test("should handle single element", () => {
    expect(calculateRange([42])).toBe(0);
  });

  test("should handle empty array", () => {
    expect(calculateRange([])).toBe(0);
  });

  test("should handle null input", () => {
    expect(calculateRange(null)).toBe(0);
  });

  test("should handle two elements", () => {
    expect(calculateRange([10, 20])).toBe(10);
  });

  test("should not access out of bounds index", () => {
    expect(calculateRange([1, 2, 3, 4, 5])).toBe(4);
  });

  test("should handle decimals", () => {
    expect(calculateRange([1.5, 2.7, 0.3, 5.1])).toBe(4.8);
  });
});

