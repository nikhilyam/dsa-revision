/*
Title: Index of First Negative Integer
Problem: Return the index of the first negative integer, or -1 when none exists.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findFirstNegativeIndex(values) {
  for (let i = 0; i <= values.length - 1; i++) {
    if (values[i] < 0) {
      return i; // Stop and return the index immediately
    }
  }

  return -1; // No negative integer found
}

console.log(findFirstNegativeIndex([10, 4, 0, -7, 3, -2])); // 3
console.log(findFirstNegativeIndex([5, 12, 0, 8]));        // -1
console.log(findFirstNegativeIndex([]));                   // -1