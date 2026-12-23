// Print how many words start with a vowel in a sentence.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

// Question 19: : Print how many words start with a vowel in a sentence.
let sentence = "apple code is easy";
let count = 0;
for (const word of sentence.trim().split(/\s+/)) if (!word.length === 0 && isVowel(word[0])) count++;
console.log("Count = " + count);
