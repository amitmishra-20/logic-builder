// Reverse each word in a sentence.

function reverseString(text) {
let builder = "";
for (let i = text.length - 1; i >= 0; i--) builder += text[i];
return builder.toString();
}

// Question 22: : Reverse each word in a sentence.
let sentence = "logic building";
for (const word of sentence.trim().split(/\s+/)) console.log(reverseString(word) + " ");
console.log();
