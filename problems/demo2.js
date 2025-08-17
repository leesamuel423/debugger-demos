/**
 * TASK: Calculate the average of an array of numbers
 *
 * Examples:
 *   calculateAverage([1, 2, 3, 4, 5]) should return 3
 *   calculateAverage([10, 20]) should return 15
 *   calculateAverage([]) should return 0
 */
function calculateAverage(values) {
  if (!values || values.length === 0) {
    return 0;
  }

  const sum = 0;

  for (const i = 0; i <= length(values); i++) {
    sum += values[i];
  }

  return sum / values.length;
}

console.log("-- calculateAverage --")
console.table([
  { testCase: "test-case-1", expected: 3, returned: calculateAverage([1, 2, 3, 4, 5]) },
  { testCase: "test-case-2", expected: 15, returned: calculateAverage([10, 20]) },
  { testCase: "test-case-3", expected: 0, returned: calculateAverage([]) }
])

/**
 * TASK: Find the median value in an array
 * Should handle unsorted arrays
 *
 * Examples:
 *   findMedian([5, 1, 3, 2, 4]) should return 3
 *   findMedian([1, 2, 3, 4]) should return 2.5
 *   findMedian([100, 10, 20, 30, 40]) should return 30
 */

function findMedian(numbers) {
  if (!numbers || numbers.length === 0) {
    return undefined;
  }

  numbers.sort();
  const mid = Math.floor(numbers.length / 2);

  if (numbers.length % 2 === 0) {
    return (numbers[mid - 1] + numbers[mid]) / 2;
  }
  return numbers[mid];
}

console.log("-- findMedian --")
console.table([
  { testCase: "test-case-1", expected: 3, returned: findMedian([5, 1, 3, 2, 4]) },
  { testCase: "test-case-2", expected: 2.5, returned: findMedian([1, 2, 3, 4]) },
  { testCase: "test-case-3", expected: 30, returned: findMedian([100, 10, 20, 30, 40]) }
])

/**
 * TASK: Calculate the variance of an array of numbers
 * Variance = average of squared differences from the mean
 *
 * Examples:
 *   calculateVariance([2, 4, 4, 4, 5, 5, 7, 9]) should return 4
 *   calculateVariance([1, 2, 3]) should return 0.6667
 *   calculateVariance([5, 5, 5, 5]) should return 0
 */

function calculateVariance(numbers) {
  if (!numbers || numbers.length === 0) {
    return 0;
  }

  const mean = calculateAverage(numbers);
  let sumSquaredDiffs = 0;

  for (let i = 0; i < numbers.length; i++) {
    const diff = numbers[i] - mean;
    sumSquaredDiffs += diff ^ 2;
  }

  return sumSquaredDiffs / numbers.length;
}

console.log("-- calculateVariance --")
console.table([
  { testCase: "test-case-1", expected: 4, returned: calculateVariance([2, 4, 4, 4, 5, 5, 7, 9]) },
  { testCase: "test-case-2", expected: 0.6667, returned: calculateVariance([1, 2, 3]) },
  { testCase: "test-case-3", expected: 0, returned: calculateVariance([5, 5, 5, 5]) }
])

/**
 * TASK: Find the mode (most frequent value) in an array
 * If multiple modes exist, return the first one found
 *
 * Examples:
 *   findMode([1, 2, 2, 3, 4]) should return 2
 *   findMode([1, 1, 2, 2, 3]) should return 1 (first mode)
 *   findMode([5, 5, 5, 5]) should return 5
 */
function findMode(numbers) {
  if (!numbers || numbers.length === 0) {
    return undefined;
  }

  const frequency = {};
  let maxFreq = 0;
  let mode = numbers[0];

  for (let num of numbers) {
    frequency[num] = frequency[num] + 1 || 1;

    if (frequency[num] > maxFreq) {
      maxFreq = frequency[num];
      mode = num;
    }
  }

  return mode;
}

console.log("-- findMode --")
console.table([
  { testCase: "test-case-1", expected: 2, returned: findMode([1, 2, 2, 3, 4]) },
  { testCase: "test-case-2", expected: 1, returned: findMode([1, 1, 2, 2, 3]) },
  { testCase: "test-case-3", expected: 5, returned: findMode([5, 5, 5, 5]) }
])

/**
 * TASK: Calculate the range (difference between max and min) of an array
 *
 * Examples:
 *   calculateRange([1, 2, 3, 4, 5]) should return 4
 *   calculateRange([5, 1, 3, 2, 4]) should return 4
 *   calculateRange([-5, -1, 3, 7]) should return 12
 */

function calculateRange(numbers) {
  if (!numbers || numbers.length === 0) {
    return 0;
  }

  let min = numbers[0];
  let max = numbers[0];

  for (let i = 1; i <= numbers.length; i++) {
    if (numbers[i] < min) min = numbers[i];
    if (numbers[i] > max) max = numbers[i];
  }

  return max - min;
}

console.log("-- calculateRange --")
console.table([
  { testCase: "test-case-1", expected: 4, returned: calculateRange([1, 2, 3, 4, 5]) },
  { testCase: "test-case-2", expected: 4, returned: calculateRange([5, 1, 3, 2, 4]) },
  { testCase: "test-case-3", expected: 12, returned: calculateRange([-5, -1, 3, 7]) }
])

export {
  calculateAverage,
  findMedian,
  calculateVariance,
  findMode,
  calculateRange,
};
