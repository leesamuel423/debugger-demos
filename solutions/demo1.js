/**
 * TASK: Find the sum of the array
 */

function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

/**
 * TASK: Find the sum of all the odd numbers in the array
 */
function sumArrayOdd(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2) {
      sum += numbers[i];
    }
  }
  return sum;
}
