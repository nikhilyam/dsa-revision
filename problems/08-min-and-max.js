/*
Title: Find Both Minimum and Maximum Values
Problem: Given a list of integers, return both the minimum and maximum values in a single pass. For an empty list, return null.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findMinMax(values) {
  if (values.length === 0) return null;

  let min = values[0];
  let max = values[0];

  for (let i = 1; i <= values.length - 1; i++) {
    if (values[i] < min) {
      min = values[i];
    }
    if (values[i] > max) {
      max = values[i];
    }
  }

  return { min: min, max: max };
}

console.log(findMinMax([12, 45, 7, 89, 23])); // { min: 7, max: 89 }
console.log(findMinMax([-50, -12, -99, -4])); // { min: -99, max: -4 }
console.log(findMinMax([])); // null