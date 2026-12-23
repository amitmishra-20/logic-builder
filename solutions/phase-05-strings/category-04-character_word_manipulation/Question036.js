// Remove duplicate characters from a string.

let text = "banana";
let result = "";
for (let i = 0; i < text.length; i++) {
let ch = text[i];
if (result.indexOf(String.valueOf(ch)) == -1) result += ch;
}
console.log(result);
