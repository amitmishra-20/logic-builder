// Count how many substrings start and end with the same character (simple logic).

let text = "abca";
let count = 0;
for (let start = 0; start < text.length; start++) {
for (let end = start; end < text.length; end++) {
if (text[start] == text[end]) count++;
}
}
console.log("Count = " + count);
