// Count consonants and vowels separately using recursion.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

function countVowelsRecursive(text, index) {
if (index == text.length) return 0;
return (isVowel(text[index]) ? 1 : 0) + countVowelsRecursive(text, index + 1);
}

function countConsonantsRecursive(text, index) {
if (index == text.length) return 0;
let ch = text[index];
let add = /[A-Za-z]/.test(ch) && !isVowel(ch) ? 1 : 0;
return add + countConsonantsRecursive(text, index + 1);
}

// Question 40: : Count consonants and vowels separately using recursion.
let text = "recursion";
console.log("Vowels = " + countVowelsRecursive(text, 0));
console.log("Consonants = " + countConsonantsRecursive(text, 0));
