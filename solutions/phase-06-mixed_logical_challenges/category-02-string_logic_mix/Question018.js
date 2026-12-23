// Check if two strings are rotations of each other.

let first = "abcd";
let second = "cdab";
console.log((first.length == second.length && (first + first).contains(second)) ? "Rotation" : "Not rotation");
