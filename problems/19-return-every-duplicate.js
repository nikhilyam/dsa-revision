/*
Title: Return Every Duplicate Value
Problem: Given a list of integers, return every unique duplicate value in the order its duplicate is encountered.
Time Complexity: O(n)
Space Complexity: O(n)
*/
function getAllDuplicates(values) {
    let duplicates = new Set();
    let seen = new Set();

    for(let i = 0; i <= values.length - 1; i++) {
        if(seen.has(values[i])) {
            duplicates.add(values[i]);            
        }
        seen.add(values[i]);
    }
    return Array.from(duplicates);
}

console.log(getAllDuplicates([1, 2, 3, 4, 5, 4, 5, 4])); // [4, 5]
console.log(getAllDuplicates([1, 2, 3, 4])); // []
console.log(getAllDuplicates([])); // []