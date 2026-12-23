// Compare two strings lexicographically (like dictionary order).

let first = "apple";
let second = "banana";
let result = first.compareTo(second);
console.log(result < 0 ? "First comes earlier" : result > 0 ? "Second comes earlier" : "Both are equal");
