/*
Title: Detect Overflow for a Fixed-Width Total
Problem: Given a list of integers and a fixed-width limit (e.g., 32-bit signed integer max or a custom cap), detect if the running total overflows the allowed range.
Time Complexity: O(n)
Space Complexity: O(n)
*/

// Example 1: Custom fixed-width limit (e.g., max total = 100)
function hasOverflow(values, maxLimit) {
  let sum = 0;
  for (let i = 0; i <= values.length - 1; i++) {
    sum = sum + values[i];
    if (sum > maxLimit) {
      return true; // Overflow detected
    }
  }
  return false;
}

// Example 2: Standard 32-bit signed integer overflow check (handles both positive & negative)
function has32BitOverflow(values) {
  const MAX_INT32 = 2147483647;  // 2^31 - 1
  const MIN_INT32 = -2147483648; // -2^31

  let sum = 0;
  for (let i = 0; i <= values.length - 1; i++) {
    // Check before adding to avoid exceeding safe limits
    if (values[i] > 0 && sum > MAX_INT32 - values[i]) return true;
    if (values[i] < 0 && sum < MIN_INT32 - values[i]) return true;

    sum = sum + values[i];
  }
  return false;
}

console.log(hasOverflow([40, 35, 30], 100)); // true (105 > 100)
console.log(hasOverflow([40, 35, 20], 100)); // false (95 <= 100)
console.log(has32BitOverflow([2000000000, 500000000])); // true