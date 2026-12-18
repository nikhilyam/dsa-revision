/*
Title: Contains Duplicate (By Sorting)
Problem: Given a list of integers, return true if any duplicate exists by sorting a copy of the array and comparing neighbors (without using a Set or Map).
Time Complexity: O(n log n)
Space Complexity: O(n)
*/

function containsDuplicateSorted(values) {
  // Make a shallow copy so we don't mutate the original array, then sort numerically
  const sorted = [...values].sort((a, b) => a - b);

  for (let i = 1; i <= sorted.length - 1; i++) {
    if (sorted[i] === sorted[i - 1]) {
      return true; // Duplicate neighbors found
    }
  }

  return false;
}

console.log(containsDuplicateSorted([4, 1, 3, 2, 1])); // true -> sorted is [1, 1, 2, 3, 4]
console.log(containsDuplicateSorted([4, 1, 3, 2]));    // false -> sorted is [1, 2, 3, 4]
console.log(containsDuplicateSorted([]));              // false