/*
Title: Preserve First-Seen Order with Map
Problem: Given a list of values, find the most frequent value while preserving first-seen order on ties (and return unique items in first-seen order).
Time Complexity: O(n)
Space Complexity: O(n)
*/

// 1. Most frequent value preserving first-seen order on ties
function mostFrequentFirstSeen(values) {
  if (values.length === 0) return null;

  // Map keeps keys in the exact order they were first inserted
  const frequencyMap = new Map();

  for (let i = 0; i <= values.length - 1; i++) {
    const item = values[i];
    if (frequencyMap.has(item)) {
      frequencyMap.set(item, frequencyMap.get(item) + 1);
    } else {
      frequencyMap.set(item, 1);
    }
  }

  let bestItem = null;
  let maxCount = 0;

  for (const [item, count] of frequencyMap) {
    // Use strict '>' (not '>=') so an earlier key keeps the lead during a tie
    if (count > maxCount) {
      maxCount = count;
      bestItem = item;
    }
  }

  return bestItem;
}

// 2. Deduplicate array while preserving first-seen order
function uniqueFirstSeen(values) {
  const seen = new Map();

  for (let i = 0; i <= values.length - 1; i++) {
    if (!seen.has(values[i])) {
      seen.set(values[i], true);
    }
  }

  return Array.from(seen.keys());
}

console.log(mostFrequentFirstSeen(['b', 'a', 'b', 'a'])); // 'b' ('b' was seen before 'a')
console.log(uniqueFirstSeen([3, 1, 3, 2, 1, 4])); // [3, 1, 2, 4]