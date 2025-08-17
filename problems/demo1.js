/**
 * TASK: Find the sum of the array
 */
function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i <= numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

console.log("-- sumArray --")
console.table([
    { testCase: "test-case-1", expected: 15, returned: sumArray([1, 2, 3, 4, 5]) },
    { testCase: "test-case-2", expected: 0, returned: sumArray([]) },
    { testCase: "test-case-3", expected: -6, returned: sumArray([-1, -2, -3]) }
])

/**
 * TASK: Find the sum of all odd numbers in the array
 */
function sumArrayOdd(numbers) {
  let sum = 0;
  for (let i = 0; i <= numbers.length; i++) {
    if (isOdd) {
      sum += numbers[i];
    }
  }
  return sum;
}

function isOdd(numbers) {
  return !numbers[i] % 2;
}

console.log("-- sumArrayOdd --")
console.table([
    { testCase: "test-case-1", expected: 9, returned: sumArrayOdd([1, 2, 3, 4, 5]) },
    { testCase: "test-case-2", expected: 0, returned: sumArrayOdd([2, 4, 6, 8]) },
    { testCase: "test-case-3", expected: 2000, returned: sumArrayOdd([999, 1000, 1001]) }
])

export { sumArray, sumArrayOdd };
