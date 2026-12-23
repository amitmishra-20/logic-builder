// Swap case: uppercase → lowercase and lowercase → uppercase.

let text = "Java Logic";
let result = "";

for (let i = 0; i < text.length; i++) {
let ch = text[i];
if ((ch >= 'A' && ch <= 'Z')) {
result += ch.toLowerCase();
} else if ((ch >= 'a' && ch <= 'z')) {
result += ch.toUpperCase();
} else {
result += ch;
}
}

console.log(result);
