// Swap first and last words in a sentence.

let words = "logic building is fun".trim().split(/\s+/);
let temp = words[0];
words[0] = words[words.length - 1];
words[words.length - 1] = temp;
for (const word of words) console.log(word + " ");
console.log();
