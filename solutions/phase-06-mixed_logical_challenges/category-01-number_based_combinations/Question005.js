// Find the factorial of a number using recursion.

function factorial(number) {
if (number == 0 || number == 1) {
return 1;
}
return number * factorial(number - 1);
}

// Question 5: : Find the factorial of a number using recursion.
let number = 5;
console.log("Factorial = " + factorial(number));
