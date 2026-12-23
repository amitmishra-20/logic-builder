// Check if a number is a strong number (sum of factorials of digits = number).

function factorial(number) {
let result = 1;
for (let value = 2; value <= number; value++) result *= value;
return result;
}

// Question 28: : Check if a number is a strong number (sum of factorials of digits = number).
let number = 5;
console.log(number + "! = " + factorial(number));
