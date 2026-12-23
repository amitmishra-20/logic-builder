// Check if a number is a palindrome using recursion.

function reverseNumber(number) {
let value = Math.abs(number);
let reversed = 0;
do {
reversed = reversed * 10 + value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return number < 0 ? -reversed : reversed;
}

function isPalindromeNumber(number) {
return Math.abs(number) == Math.abs(reverseNumber(number));
}

// Question 13: : Check if a number is a palindrome using recursion.
let number = 12321;
console.log(isPalindromeNumber(number) ? "Palindrome" : "Not palindrome");
