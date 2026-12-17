/*
Title: Return Only Duplicate Values
Problem: Given a list of integers, return only the values that appear more than once using a Map.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function findDuplicates(values) {
  const frequencyMap = new Map();
  const duplicates = [];

  for (let i = 0; i <= values.length - 1; i++) {
    const num = values[i];
    if (frequencyMap.has(num)) {
      frequencyMap.set(num, frequencyMap.get(num) + 1);
    } else {
      frequencyMap.set(num, 1);
    }
  }

  for (const [num, count] of frequencyMap) {
    if (count > 1) {
      duplicates.push(num);
    }
  }

  return duplicates;
}

console.log(findDuplicates([4, 2, 4, 7, 2, 4, 9])); // [4, 2]
console.log(findDuplicates([1, 2, 3, 4])); // []
console.log(findDuplicates([])); // []