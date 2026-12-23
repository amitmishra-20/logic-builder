// Take a 3-digit number and check if all digits are distinct.

let number = 427;
let hundreds = number / 100;
let tens = (Math.trunc(number / 10)) % 10;
let ones = number % 10;
if (hundreds != tens && tens != ones && hundreds != ones) console.log("All digits are distinct");
else console.log("Digits are not distinct");
