// Replace all vowels with ‘*’.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

// Question 33: : Replace all vowels with '*'.
let text = "logic";
let result = "";
for (let i = 0; i < text.length; i++) result += isVowel(text[i]) ? '*' : text[i];
console.log(result);
