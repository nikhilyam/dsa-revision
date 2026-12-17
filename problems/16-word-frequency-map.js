/*
Title: Word Frequency Counter
Problem: Given a string of text, count how many times each word appears (case-insensitive, ignoring punctuation) using a Map.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function countWords(text) {
  const frequencyMap = new Map();

  // Normalize to lowercase, strip punctuation, and split on whitespace
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .trim()
    .split(/\s+/);

  // Handle empty or whitespace-only strings
  if (words.length === 1 && words[0] === '') {
    return frequencyMap;
  }

  for (let i = 0; i <= words.length - 1; i++) {
    const word = words[i];
    if (frequencyMap.has(word)) {
      frequencyMap.set(word, frequencyMap.get(word) + 1);
    } else {
      frequencyMap.set(word, 1);
    }
  }

  return frequencyMap;
}

console.log(countWords("Code fast, code clean, and keep learning code!"));
// Map(6) { 'code' => 3, 'fast' => 1, 'clean' => 1, 'and' => 1, 'keep' => 1, 'learning' => 1 }

console.log(countWords("   "));
// Map(0) {}