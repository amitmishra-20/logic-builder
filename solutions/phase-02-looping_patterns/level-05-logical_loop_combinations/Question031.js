// Print all numbers whose sum of digits is even (1–100).

function sumDigits(number) {
let value = Math.abs(number);
let sum = 0;
do {
sum += value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return sum;
}

// Question 31: : Print all numbers whose sum of digits is even (1-100).
let number = 9876;
console.log("Sum of digits = " + sumDigits(number));
