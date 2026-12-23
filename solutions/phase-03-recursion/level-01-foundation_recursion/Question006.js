// Print factorial of a number recursively.

function factorial(number) {
let result = 1;
for (let value = 2; value <= number; value++) result *= value;
return result;
}

// Question 6: : Print factorial of a number recursively.
let number = 5;
console.log(number + "! = " + factorial(number));
