// Count vowels in a string recursively.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

function countVowelsRecursive(text, index) {
if (index == text.length) return 0;
return (isVowel(text[index]) ? 1 : 0) + countVowelsRecursive(text, index + 1);
}

// Question 33: : Count vowels in a string recursively.
let text = "recursion";
console.log("Vowels = " + countVowelsRecursive(text, 0));
