// Find the word with maximum vowels in a sentence.

let sentence = "logic building practice";
let best = "";
for (const word of sentence.trim().split(/\s+/)) {
if (word.length > best.length) best = word;
}
console.log(best);
