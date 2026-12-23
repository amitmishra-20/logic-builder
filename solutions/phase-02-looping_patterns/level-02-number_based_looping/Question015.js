// Check if a number is an Armstrong number.

function isArmstrong(number) {
let value = number;
let digits = 0;
do {
digits++;
value = Math.trunc(value / 10);
} while (value > 0);
let sum = 0;
value = number;
do {
let digit = value % 10;
let power = 1;
for (let i = 1; i <= digits; i++) power *= digit;
sum += power;
value = Math.trunc(value / 10);
} while (value > 0);
return sum == number;
}

// Question 15: : Check if a number is an Armstrong number.
let number = 153;
console.log(isArmstrong(number) ? "Armstrong number" : "Not Armstrong number");
