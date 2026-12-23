// Take a character and check if it’s a vowel or consonant.

function isVowel(ch) {
let lower = ch.toLowerCase();
return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
}

// Question 9: : Take a character and check if it's a vowel or consonant.
let ch = 'e';
if (/[A-Za-z]/.test(ch)) {
if (isVowel(ch)) console.log("Vowel");
else console.log("Consonant");
} else {
    console.log("Not an alphabet");
}
