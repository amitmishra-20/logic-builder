// Take a 4-digit number and check if the first and last digits are equal.

let number = 4554;
let firstDigit = number / 1000;
let lastDigit = number % 10;
if (firstDigit == lastDigit) console.log("First and last digits are equal");
else console.log("First and last digits are not equal");
