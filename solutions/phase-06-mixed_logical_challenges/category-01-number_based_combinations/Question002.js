// Find the sum of digits of a number (use loop).

function sumDigits(number) {
let value = Math.abs(number);
let sum = 0;
do {
sum += value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return sum;
}

// Question 2: : Find the sum of digits of a number (use loop).
let number = 9876;
console.log("Sum of digits = " + sumDigits(number));
