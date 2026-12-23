// Reverse a string using recursion.

function reverseRecursive(text) {
if (text.length === 0) return "";
return reverseRecursive(text.slice(1)) + text[0];
}

// Question 31: : Reverse a string using recursion.
let text = "logic";
console.log(reverseRecursive(text));
