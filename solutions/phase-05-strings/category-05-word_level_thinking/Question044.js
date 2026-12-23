// Find the shortest word in a sentence.

let sentence = "logic building is fun";
let best = sentence.trim().split(/\s+/)[0];
for (const word of sentence.trim().split(/\s+/)) if (word.length < best.length) best = word;
console.log(best);
