/*
Title: Find the Most Frequent Value
Problem: Given a list of values, return the value with the highest frequency using a Map. If there is a tie, return the first-seen value. For an empty list, return null.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findMostFrequent(values) {
  if (values.length === 0) return null;

  const frequencyMap = new Map();

  for (let i = 0; i <= values.length - 1; i++) {
    const item = values[i];
    if (frequencyMap.has(item)) {
      frequencyMap.set(item, frequencyMap.get(item) + 1);
    } else {
      frequencyMap.set(item, 1);
    }
  }

  let mostFrequentItem = null;
  let maxCount = 0;

  for (const [item, count] of frequencyMap) {
    if (count > maxCount) {
      maxCount = count;
      mostFrequentItem = item;
    }
  }

  return mostFrequentItem;
}

console.log(findMostFrequent([4, 2, 4, 7, 2, 4, 9])); // 4
console.log(findMostFrequent([5, 8, 5, 8])); // 5 (first-seen wins on tie)
console.log(findMostFrequent([])); // null