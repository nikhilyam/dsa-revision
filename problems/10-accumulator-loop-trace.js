/*
Title: Accumulator Loop Trace
Problem: A loop visits 3, then 1, then 2 and adds each value to a running total.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function sumTrace(values) {
  let total = 0;

  for (let i = 0; i <= values.length - 1; i++) {
    total = total + values[i];
  }

  return total;
}

console.log(sumTrace([3, 1, 2])); // 6
