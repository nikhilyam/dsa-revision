/*
Title: Contains Duplicate in Integer List
Problem: Return true when an integer list contains a duplicate, otherwise return false.
Time Complexity: O(n)
Space Complexity: O(n)
*/
function hasDuplicate(values){
    let seen = new Set();
    for (let i = 0; i <= values.length-1; i++){
        if(seen.has(values[i])){
            return true;
        } 
        seen.add(values[i]);
    }
    return false;
}

console.log(hasDuplicate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])); // false
console.log(hasDuplicate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1])); // true
console.log(hasDuplicate([])); // false