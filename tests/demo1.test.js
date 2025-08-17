import { sumArray, sumArrayOdd } from "../problems/demo1.js";

describe("sumArray", () => {
  test("should return 0 for empty array", () => {
    expect(sumArray([])).toBe(0);
  });

  test("should return the single element for single-element array", () => {
    expect(sumArray([5])).toBe(5);
  });

  test("should sum positive numbers correctly", () => {
    expect(sumArray([1, 2, 3, 4, 5])).toBe(15);
  });

  test("should handle negative numbers", () => {
    expect(sumArray([-1, -2, -3])).toBe(-6);
  });

  test("should handle mixed positive and negative numbers", () => {
    expect(sumArray([10, -5, 3, -2])).toBe(6);
  });

  test("should handle decimal numbers", () => {
    expect(sumArray([1.5, 2.5, 3.0])).toBe(7);
  });

  test("should handle large arrays", () => {
    const largeArray = Array.from({ length: 1000 }, (_, i) => i + 1);
    expect(sumArray(largeArray)).toBe(500500);
  });

  test("should return 0 for array of zeros", () => {
    expect(sumArray([0, 0, 0, 0])).toBe(0);
  });
});

describe("sumArrayOdd", () => {
  test("should return 0 for empty array", () => {
    expect(sumArrayOdd([])).toBe(0);
  });

  test("should return 0 for array with only even numbers", () => {
    expect(sumArrayOdd([2, 4, 6, 8])).toBe(0);
  });

  test("should return the single odd element for single odd element array", () => {
    expect(sumArrayOdd([5])).toBe(5);
  });

  test("should return 0 for single even element array", () => {
    expect(sumArrayOdd([4])).toBe(0);
  });

  test("should sum only odd positive numbers", () => {
    expect(sumArrayOdd([1, 2, 3, 4, 5])).toBe(9); // 1 + 3 + 5
  });

  test("should handle negative odd numbers", () => {
    expect(sumArrayOdd([-1, -2, -3, -4])).toBe(-4); // -1 + -3
  });

  test("should handle mixed positive and negative odd numbers", () => {
    expect(sumArrayOdd([10, -5, 3, -2, 7])).toBe(5); // -5 + 3 + 7
  });

  test("should handle decimal numbers (odd integers only)", () => {
    expect(sumArrayOdd([1.5, 2, 3, 4.7, 5])).toBe(8); // 3 + 5 (decimals aren't odd)
  });

  test("should handle large arrays with mixed even and odd", () => {
    expect(sumArrayOdd([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])).toBe(25); // 1+3+5+7+9
  });

  test("should return 0 for array of zeros", () => {
    expect(sumArrayOdd([0, 0, 0, 0])).toBe(0);
  });

  test("should handle very large odd numbers", () => {
    expect(sumArrayOdd([999, 1000, 1001])).toBe(2000); // 999 + 1001
  });

  test("should sum consecutive odd numbers", () => {
    expect(sumArrayOdd([1, 3, 5, 7, 9])).toBe(25);
  });
});

