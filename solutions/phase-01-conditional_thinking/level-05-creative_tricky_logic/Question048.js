// Take an integer (1–9999) and check if the sum of its digits is greater than the product of its digits.

function sumDigits(number) {
let value = Math.abs(number);
let sum = 0;
do {
sum += value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return sum;
}

function productDigits(number) {
let value = Math.abs(number);
let product = 1;
if (value == 0) return 0;
while (value > 0) {
product *= value % 10;
value = Math.trunc(value / 10);
}
return product;
}

// Question 48: : Take an integer (1-9999) and check if the sum of its digits is greater than the product of its digits.
let number = 1234;
let sum = sumDigits(number);
let product = productDigits(number);
if (sum > product) console.log("Digit sum is greater");
else console.log("Digit product is greater or equal");
