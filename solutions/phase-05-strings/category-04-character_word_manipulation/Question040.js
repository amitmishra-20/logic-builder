// Shift each character by 1 (e.g., “abc” → “bcd”).

let text = "abc";
let result = "";
for (let i = 0; i < text.length; i++) result += (char) (text[i] + 1);
console.log(result);
