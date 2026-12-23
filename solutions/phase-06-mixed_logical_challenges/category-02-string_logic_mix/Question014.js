// Replace every vowel in a string with its position (a=1, e=2. ..).

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

// Question 14: : Replace every vowel in a string with its position (a=1, e=2...).
let text = "education";
let result = "";
for (let i = 0; i < text.length; i++) {
let ch = text[i];
if (isVowel(ch)) result += "aeiou".indexOf(ch.toLowerCase()) + 1;
else result += ch;
}
console.log(result);
