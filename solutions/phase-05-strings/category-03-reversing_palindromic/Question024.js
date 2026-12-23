// Check whether a string is a palindrome.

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

// Question 24: : Check whether a string is a palindrome.
let text = "level";
console.log(isPalindromeString(text) ? "Palindrome" : "Not palindrome");
