/*
Title: Index of First Negative Integer (Optional Result)
Problem: Return the index of the first negative integer, or null (optional result) when none exists.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findFirstNegativeIndex(values) {
  for (let i = 0; i <= values.length - 1; i++) {
    if (values[i] < 0) {
      return i; // Found: return the index
    }
  }

  return null; // Not found: return null instead of -1
}

console.log(findFirstNegativeIndex([10, 4, 0, -7, 3, -2])); // 3
console.log(findFirstNegativeIndex([5, 12, 0, 8]));        // null
console.log(findFirstNegativeIndex([]));                   // null
