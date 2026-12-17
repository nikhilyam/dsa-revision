/*
Title: Sum of Array Elements
Problem: Given a list of integers, return their sum. For an empty list, return 0.
Time Complexity: O(n)
Space Complexity: O(n) (Total space including input array; O(1) extra space)
*/

function sumValues(values) {
  let sum = 0;
  for (let i = 0; i <= values.length - 1; i++) {
    sum = sum + values[i];
  }
  return sum;
}

console.log(sumValues([1, 2, 3, 4])); // 10
