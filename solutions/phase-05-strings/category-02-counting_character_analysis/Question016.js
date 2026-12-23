// Count how many times a given character appears in a string.

let text = "banana";
let target = 'a';
let count = 0;
for (let i = 0; i < text.length; i++) if (text[i] == target) count++;
console.log("Count = " + count);
