// Count the number of digits in a number recursively.

function recursiveDigitCount(number) {
number = Math.abs(number);
if (number < 10) return 1;
return 1 + recursiveDigitCount(Math.trunc(number / 10));
}

// Question 11: : Count the number of digits in a number recursively.
let number = 98765;
console.log("Digits = " + recursiveDigitCount(number));
