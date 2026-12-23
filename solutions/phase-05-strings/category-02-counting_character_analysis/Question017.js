// Count how many alphabets are before ‘m’ and after ‘m’ in a given string.

let text = "alphabet";
let before = 0, after = 0;
for (let i = 0; i < text.length; i++) {
let ch = text[i].toLowerCase();
if (ch >= 'a' && ch < 'm') before++;
else if (ch > 'm' && ch <= 'z') after++;
}
console.log("Before m = " + before + ", After m = " + after);
