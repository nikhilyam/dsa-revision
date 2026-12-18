/*
Title: Return Every Matching Index
Problem: Given a list of integers and a target value, return an array of every index where the element equals the target. Return [] when none match.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findMatchingIndices(values, target) {
  const indices = [];

  for (let i = 0; i <= values.length - 1; i++) {
    if (values[i] === target) {
      indices.push(i);
    }
  }

  return indices;
}

console.log(findMatchingIndices([4, 2, 4, 7, 4], 4)); // [0, 2, 4]
console.log(findMatchingIndices([1, 2, 3, 4], 9));    // []
console.log(findMatchingIndices([], 4));              // []