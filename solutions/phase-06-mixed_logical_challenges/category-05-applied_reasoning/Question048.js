// Print characters that are common in two strings.

let first = "logic";
let second = "coding";
for (let i = 0; i < first.length; i++) {
let ch = first[i];
if (second.indexOf(ch) >= 0 && first.indexOf(ch) == i) console.log(ch);
}
