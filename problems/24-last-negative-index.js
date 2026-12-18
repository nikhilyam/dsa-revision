/*
Title: Index of Last Negative Integer
Problem: Given a list of integers, return the index of the last negative integer, or null when none exists.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findLastNegativeIndex(values) {
  for (let i = values.length - 1; i >= 0; i--) {
    if (values[i] < 0) {
      return i; // Stop and return the index immediately from the end
    }
  }

  return null; // No negative integer found
}

console.log(findLastNegativeIndex([10, -4, 0, -7, 3, 2])); // 3 (-7 is at index 3)
console.log(findLastNegativeIndex([5, 12, 0, 8]));         // null
console.log(findLastNegativeIndex([]));                    // null