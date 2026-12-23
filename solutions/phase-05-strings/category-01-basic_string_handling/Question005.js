// Count how many characters (excluding spaces) are in the string.

let text = "logic building";
let count = 0;
for (let i = 0; i < text.length; i++) if (text[i] != ' ') count++;
console.log("Characters = " + count);
