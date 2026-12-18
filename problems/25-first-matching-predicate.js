/*
Title: Find First Value Satisfying a Predicate
Problem: Given a list of values and a predicate function, return the first value that satisfies the predicate, or null when none exists.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findFirstMatch(values, predicate) {
  for (let i = 0; i <= values.length - 1; i++) {
    if (predicate(values[i])) {
      return values[i]; // Return the first matching value immediately
    }
  }

  return null; // No element satisfied the predicate
}

// Example predicates
const isNegative = num => num < 0;
const isEven = num => num % 2 === 0;
const greaterThanTen = num => num > 10;

console.log(findFirstMatch([5, 12, -3, 8, -9], isNegative));     // -3
console.log(findFirstMatch([3, 7, 14, 20], isEven));           // 14
console.log(findFirstMatch([1, 4, 9], greaterThanTen));        // null
console.log(findFirstMatch([], isEven));                       // null