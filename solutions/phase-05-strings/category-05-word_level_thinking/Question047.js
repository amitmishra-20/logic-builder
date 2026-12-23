// Count how many words contain the letter ‘a’.

let sentence = "java logic arrays";
let count = 0;
for (const word of sentence.trim().split(/\s+/)) if (word.indexOf('a') >= 0) count++;
console.log("Count = " + count);
