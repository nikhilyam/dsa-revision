/*
Title: Process Values from a Stream
Problem: Process incoming values from a continuous stream one at a time, maintaining a running sum, count, and average without knowing the total size in advance.
Time Complexity: O(n)
Space Complexity: O(n)
*/

// Example 1: Plain function using closure (no class or constructor)
function createStreamProcessor() {
  let sum = 0;
  let count = 0;

  return function next(value) {
    sum = sum + value;
    count = count + 1;
    return {
      sum: sum,
      count: count,
      average: sum / count
    };
  };
}

// Example 2: Simple loop processing values from a stream array
function processStream(streamValues) {
  let sum = 0;
  let count = 0;
  const runningAverages = [];

  for (let i = 0; i <= streamValues.length - 1; i++) {
    sum = sum + streamValues[i];
    count = count + 1;
    runningAverages.push(sum / count);
  }

  return runningAverages;
}

const addValue = createStreamProcessor();
console.log(addValue(10)); // { sum: 10, count: 1, average: 10 }
console.log(addValue(20)); // { sum: 30, count: 2, average: 15 }
console.log(addValue(30)); // { sum: 60, count: 3, average: 20 }

console.log(processStream([10, 20, 30])); // [10, 15, 20]