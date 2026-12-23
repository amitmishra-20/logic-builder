// Check if a number is palindrome (121 → true).

let number = 121;
let value = number;
let reversed = 0;

while (value > 0) {
let digit = value % 10;
reversed = reversed * 10 + digit;
value = Math.trunc(value / 10);
}

console.log(number == reversed ? "Palindrome" : "Not palindrome");
