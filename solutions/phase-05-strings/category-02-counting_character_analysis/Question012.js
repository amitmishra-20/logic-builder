// Count the number of digits, letters, and special characters in a string.

let number = 98765;
let value = Math.abs(number);
let count = 0;
do {
count++;
value = Math.trunc(value / 10);
} while (value > 0);
console.log("Digits = " + count);
