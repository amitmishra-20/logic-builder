// Check if two strings are the reverse of each other.

function reverseString(text) {
let builder = "";
for (let i = text.length - 1; i >= 0; i--) builder += text[i];
return builder.toString();
}

// Question 25: : Check if two strings are the reverse of each other.
let first = "abc";
let second = "cba";
console.log(reverseString(first) === second ? "Reverse of each other" : "Not reverse of each other");
