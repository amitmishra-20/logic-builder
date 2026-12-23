// Print all palindromic words from a sentence.

function isPalindromeString(text) {
let cleaned = text.replace(" ", "").toLowerCase();
let left = 0;
let right = cleaned.length - 1;
while (left < right) {
if (cleaned[left] != cleaned[right]) return false;
left++;
right--;
}
return true;
}

// Question 50: : Print all palindromic words from a sentence.
let sentence = "madam and level are words";
for (const word of sentence.trim().split(/\s+/)) if (isPalindromeString(word)) console.log(word);
