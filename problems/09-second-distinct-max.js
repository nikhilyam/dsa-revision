/*
Title: Find the Second Distinct Maximum
Problem: Given a list of integers, return the second largest distinct value in a single pass. If there is no second distinct maximum, return null.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findSecondDistinctMax(values) {
  if (values.length < 2) return null;

  let firstMax = -Infinity;
  let secondMax = -Infinity;

  for (let i = 0; i <= values.length - 1; i++) {
    const current = values[i];

    if (current > firstMax) {
      secondMax = firstMax;
      firstMax = current;
    } else if (current > secondMax && current !== firstMax) {
      secondMax = current;
    }
  }

  return secondMax === -Infinity ? null : secondMax;
}

console.log(findSecondDistinctMax([12, 45, 7, 89, 89, 23])); // 45
console.log(findSecondDistinctMax([5, 5, 5])); // null
console.log(findSecondDistinctMax([-10, -3, -25, -3])); // -10