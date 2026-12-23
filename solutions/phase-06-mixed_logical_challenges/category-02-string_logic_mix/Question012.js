// Count vowels in each word of a sentence.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

function countVowels(text) {
let count = 0;
for (let i = 0; i < text.length; i++) {
if (isVowel(text[i])) count++;
}
return count;
}

// Question 12: : Count vowels in each word of a sentence.
let sentence = "logic building";
for (const word of sentence.trim().split(/\s+/)) console.log(word + " -> " + countVowels(word));
