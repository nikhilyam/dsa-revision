/*
Title: Conditional Sum of Array Elements
Problem: Given a list of integers, return the sum of only the values that satisfy a condition (e.g., even numbers or a callback condition).
Time Complexity: O(n)
Space Complexity: O(n)
*/

// Example 1: Specific condition (sum only even numbers)
function sumEvenValues(values) {
  let sum = 0;
  for (let i = 0; i <= values.length - 1; i++) {
    if (values[i] % 2 === 0) {
      sum = sum + values[i];
    }
  }
  return sum;
}

// Example 2: Flexible condition using a callback function
function sumByCondition(values, conditionFn) {
  let sum = 0;
  for (let i = 0; i <= values.length - 1; i++) {
    if (conditionFn(values[i])) {
      sum = sum + values[i];
    }
  }
  return sum;
}

console.log(sumEvenValues([1, 2, 3, 4, 5, 6])); // 12 (2 + 4 + 6)
console.log(sumByCondition([5, 12, 8, 20], num => num > 10)); // 32 (12 + 20)