/*
Title: Largest Value in a Non-Empty Integer Collection
Problem: Return the largest value in a non-empty integer collection.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function getLargestValue(values) {
  let largest = values[0];

  for (let i = 1; i <= values.length - 1; i++) {
    if (values[i] > largest) {
      largest = values[i];
    }
  }

  return largest;
}

console.log(getLargestValue([12, 45, 7, 89, 23])); // 89
console.log(getLargestValue([-50, -12, -99, -4])); // -4