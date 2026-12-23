// Find product of digits of a number recursively.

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

// Question 14: : Find product of digits of a number recursively.
let number = 2345;
console.log("Product of digits = " + productDigits(number));
