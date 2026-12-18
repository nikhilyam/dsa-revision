/*
Title: Detect Duplicates Within Distance K
Problem: Given a list of integers and an integer k, return true if any duplicate values exist within distance k (|i - j| <= k), otherwise return false.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function hasNearbyDuplicate(values, k) {
  const lastSeenIndex = new Map();

  for (let i = 0; i <= values.length - 1; i++) {
    const num = values[i];

    if (lastSeenIndex.has(num)) {
      const distance = i - lastSeenIndex.get(num);
      if (distance <= k) {
        return true;
      }
    }

    // Always update to the most recent index
    lastSeenIndex.set(num, i);
  }

  return false;
}

console.log(hasNearbyDuplicate([1, 2, 3, 1], 3)); // true (indices 0 and 3 -> 3 - 0 <= 3)
console.log(hasNearbyDuplicate([1, 0, 1, 1], 1)); // true (indices 2 and 3 -> 3 - 2 <= 1)
console.log(hasNearbyDuplicate([1, 2, 3, 1, 2, 3], 2)); // false (distance is 3 > 2)