// Print the factorial of a given number.

function factorial(number) {
let result = 1;
for (let value = 2; value <= number; value++) result *= value;
return result;
}

// Question 9: : Print the factorial of a given number.
let number = 5;
console.log(number + "! = " + factorial(number));
