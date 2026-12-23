// Count how many vowels and consonants are in a string.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

// Question 11: : Count how many vowels and consonants are in a string.
let text = "logic";
let vowels = 0, consonants = 0;
for (let i = 0; i < text.length; i++) {
let ch = text[i];
if (/[A-Za-z]/.test(ch)) {
if (isVowel(ch)) vowels++;
else consonants++;
}
}
console.log("Vowels = " + vowels + ", Consonants = " + consonants);
