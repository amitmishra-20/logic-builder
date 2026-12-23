// Count how many words have even length.

let sentence = "logic building is fun";
let count = 0;
for (const word of sentence.trim().split(/\s+/)) if (word.length % 2 == 0) count++;
console.log("Count = " + count);
