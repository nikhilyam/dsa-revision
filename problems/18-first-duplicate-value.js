/*
Title: Return First Duplicate Value
Problem: Given a list of integers, return the first duplicate value encountered. If no duplicate exists, return null.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function firstDuplicate(values) {
  const seen = new Set();

  for (let i = 0; i <= values.length - 1; i++) {
    if (seen.has(values[i])) {
      return values[i]; // Stop immediately on the first duplicate
    }
    seen.add(values[i]);
  }

  return null; // Explicit return when no duplicates exist
}

console.log(firstDuplicate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 4, 5])); // 4
console.log(firstDuplicate([1, 2, 3, 4])); // null
console.log(firstDuplicate([])); // null