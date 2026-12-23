// Print all Armstrong numbers between 1 and 1000. Cod

function factorial(number) {
let result = 1;
for (let value = 2; value <= number; value++) result *= value;
return result;
}

// Question 4: : Print all Armstrong numbers between 1 and 1000.
let number = 145;
let value = number;
let sum = 0;
while (value > 0) {
let digit = value % 10;
sum += factorial(digit);
value = Math.trunc(value / 10);
}
console.log(sum == number ? "Strong number" : "Not strong number");
