// Count how many spaces are there in a sentence.

let text = "logic building is fun";
let spaces = 0;
for (let i = 0; i < text.length; i++) if (text[i] == ' ') spaces++;
console.log("Spaces = " + spaces);
