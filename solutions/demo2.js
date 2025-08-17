/**
 * TASK: Calculate the average of an array of numbers
 */
function calculateAverage(values) {
  if (!values || values.length === 0) {
    return 0;
  }
  
  let sum = 0;
  let count = 0;
  
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    count++;
  }
  
  return sum / count;
}

/**
 * TASK: Find the median value in an array
 * Should handle unsorted arrays
 */
function findMedian(numbers) {
  if (!numbers || numbers.length === 0) {
    return undefined;
  }
  
  // Correct numeric sort
  numbers.sort((a, b) => a - b);
  const mid = Math.floor(numbers.length / 2);
  
  if (numbers.length % 2 === 0) {
    return (numbers[mid - 1] + numbers[mid]) / 2;
  }
  return numbers[mid];
}

/**
 * TASK: Calculate the variance of an array of numbers
 * Variance = average of squared differences from the mean
 */
function calculateVariance(numbers) {
  if (!numbers || numbers.length === 0) {
    return 0;
  }
  
  const mean = calculateAverage(numbers);
  let sumSquaredDiffs = 0;
  
  for (let i = 0; i < numbers.length; i++) {
    const diff = numbers[i] - mean;
    sumSquaredDiffs += diff * diff;
  }
  
  // Correct formula: divide by n, not n-1 for population variance
  return sumSquaredDiffs / numbers.length;
}

/**
 * TASK: Find the mode (most frequent value) in an array
 * If multiple modes exist, return the first one found
 */
function findMode(numbers) {
  if (!numbers || numbers.length === 0) {
    return undefined;
  }
  
  const frequency = {};
  let maxFreq = 0;
  let mode = numbers[0];
  
  for (let num of numbers) {
    // Correct operator precedence with parentheses
    frequency[num] = (frequency[num] || 0) + 1;
    
    if (frequency[num] > maxFreq) {
      maxFreq = frequency[num];
      mode = num;
    }
  }
  
  return mode;
}

/**
 * TASK: Calculate the range (difference between max and min) of an array
 */
function calculateRange(numbers) {
  if (!numbers || numbers.length === 0) {
    return 0;
  }
  
  let min = numbers[0];
  let max = numbers[0];
  
  // Correct loop condition: i < numbers.length, not i <= numbers.length
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) min = numbers[i];
    if (numbers[i] > max) max = numbers[i];
  }
  
  return max - min;
}

export { calculateAverage, findMedian, calculateVariance, findMode, calculateRange };