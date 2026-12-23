// Print the middle character(s) of a string.

let text = "coding";
let length = text.length;
if (length % 2 == 0) console.log(text.slice(Math.trunc(length / 2) - 1, Math.trunc(length / 2) + 1));
else console.log(text[Math.trunc(length / 2)]);
