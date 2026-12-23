// Reverse words in a string if their length is even.

function reverseString(text) {
let builder = "";
for (let i = text.length - 1; i >= 0; i--) builder += text[i];
return builder.toString();
}

// Question 13: : Reverse words in a string if their length is even.
let sentence = "code logic java";
for (const word of sentence.trim().split(/\s+/)) {
if (word.length % 2 == 0) console.log(reverseString(word) + " ");
else console.log(word + " ");
}
console.log();
