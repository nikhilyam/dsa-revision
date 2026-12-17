/*
Title: Count Strictly Positive Integers
Problem: Given a list of integers, count how many integers are strictly positive (> 0).
Time Complexity: O(n)
Space Complexity: O(n)
*/

function countPositive(values) {
  let count = 0;

  for (let i = 0; i <= values.length - 1; i++) {
    if (values[i] > 0) {
      count = count + 1;
    }
  }

  return count;
}

console.log(countPositive([-3, 0, 4, 7, -1, 2])); // 3 (4, 7, 2)
console.log(countPositive([-5, 0, -2])); // 0
console.log(countPositive([])); // 0

/*
Example of using a Map to count strictly positive integers
*/

function countPositive(values) {
  const counts = new Map();
  counts.set('positive', 0);

  for (let i = 0; i <= values.length - 1; i++) {
    if (values[i] > 0) {
      counts.set('positive', counts.get('positive') + 1);
    }
  }

  return counts.get('positive');
}

console.log(countPositive([-3, 0, 4, 7, -1, 2])); // 3 (4, 7, 2)
console.log(countPositive([-5, 0, -2])); // 0
console.log(countPositive([])); // 0
