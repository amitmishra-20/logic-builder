// Print characters that appear more than once (without map).

let text = "programming";
for (let i = 0; i < text.length; i++) {
let count = 0;
for (let j = 0; j < text.length; j++) if (text[i] == text[j]) count++;
if (count > 1 && text.indexOf(text[i]) == i) console.log(text[i]);
}
