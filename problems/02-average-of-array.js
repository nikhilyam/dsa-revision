/*
Title: Average of Array Elements
Problem: Given a list of numbers, return their average. For an empty list, return 0.
Time Complexity: O(n)
Space Complexity: O(n)
*/

function averageValues(values){
    if (values.length === 0) return 0;

    let sum = 0;
    for(let i = 0; i<= values.length-1; i++) {
        sum = sum + values[i];
    }

    return sum / values.length;
}

console.log(averageValues([10, 20, 30, 40])); // 25
console.log(averageValues([])); // 0