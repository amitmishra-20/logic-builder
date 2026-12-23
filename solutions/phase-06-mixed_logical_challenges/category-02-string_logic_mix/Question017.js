// Toggle case for every alternate word in a sentence.

let words = "logic building is fun".trim().split(/\s+/);
for (let i = 0; i < words.length; i++) {
if (i % 2 == 0) console.log(words[i].toUpperCase() + " ");
else console.log(words[i].toLowerCase() + " ");
}
console.log();
