// Remove duplicate words from a sentence.

let words = "java logic java code".trim().split(/\s+/);
let result = "";
for (let i = 0; i < words.length; i++) {
let seen = false;
for (let j = 0; j < i; j++) if (words[i] === words[j]) seen = true;
if (!seen) result += words[i] + " ";
}
console.log(result.toString().trim());
