// Reverse the order of words in a sentence.

let words = "logic building is fun".trim().split(/\s+/);
for (let i = words.length - 1; i >= 0; i--) console.log(words[i] + " ");
console.log();
