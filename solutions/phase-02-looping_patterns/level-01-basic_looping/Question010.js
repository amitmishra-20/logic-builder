// Print the product of digits of a given number.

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

// Question 10: : Print the product of digits of a given number.
let number = 2345;
console.log("Product of digits = " + productDigits(number));
