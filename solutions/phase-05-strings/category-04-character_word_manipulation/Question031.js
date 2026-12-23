// Remove all vowels from a string.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

// Question 31: : Remove all vowels from a string.
let text = "logic building";
let result = "";
for (let i = 0; i < text.length; i++) if (!isVowel(text[i])) result += text[i];
console.log(result);
