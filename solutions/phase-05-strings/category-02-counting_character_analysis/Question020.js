// Count how many words end with ‘s’.

let sentence = "cats run across roads";
let count = 0;
for (const word of sentence.trim().split(/\s+/)) if (word.endsWith("s")) count++;
console.log("Count = " + count);
