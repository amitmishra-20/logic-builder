// Print factorial of each number from 1 to n.

function factorial(number) {
let result = 1;
for (let value = 2; value <= number; value++) result *= value;
return result;
}

// Question 38: : Print factorial of each number from 1 to n.
let n = 6;
for (let number = 1; number <= n; number++) console.log(number + "! = " + factorial(number));
