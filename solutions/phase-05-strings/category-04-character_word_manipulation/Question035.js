// Print the string after removing all digits.

let text = "code123";
let result = "";
for (let i = 0; i < text.length; i++) if (!/\d/.test(text[i])) result += text[i];
console.log(result);
