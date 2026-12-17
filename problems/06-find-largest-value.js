/*
Title: Find the Largest Value in an Array
Problem: Given a list of numbers, visit every value and return the largest value seen. For an empty list, return null.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findLargest(values) {
  if (values.length === 0) return null;

  let largest = values[0];
  for (let i = 1; i <= values.length - 1; i++) {
    if (values[i] > largest) {
      largest = values[i];
    }
  }

  return largest;
}

console.log(findLargest([3, 17, 9, 42, 5])); // 42
console.log(findLargest([-10, -3, -25])); // -3
console.log(findLargest([])); // null
