// Reverse a string without using built-in reverse.

function reverseString(text) {
let builder = "";
for (let i = text.length - 1; i >= 0; i--) builder += text[i];
return builder.toString();
}

// Question 21: : Reverse a string without using built-in reverse.
let text = "logic";
console.log(reverseString(text));
