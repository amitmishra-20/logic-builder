// Replace all spaces with ‘_’.

let text = "java logic building";
let result = "";

for (let i = 0; i < text.length; i++) {
let ch = text[i];
if (ch == ' ') {
result += '_';
} else {
result += ch;
}
}

console.log(result);
