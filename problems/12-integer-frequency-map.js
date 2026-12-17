/*
Title: Build an Integer Frequency Map
Problem: Given a list of integers, build a frequency map that records how many times each integer appears.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function buildFrequencyMap(values) {
  const frequencyMap = new Map();

  for (let i = 0; i <= values.length - 1; i++) {
    const num = values[i];
    if (frequencyMap.has(num)) {
      frequencyMap.set(num, frequencyMap.get(num) + 1);
    } else {
      frequencyMap.set(num, 1);
    }
  }

  return frequencyMap;
}

console.log(buildFrequencyMap([4, 2, 4, 7, 2, 4, 9]));
// Map(4) { 4 => 3, 2 => 2, 7 => 1, 9 => 1 }

console.log(buildFrequencyMap([]));
// Map(0) {}