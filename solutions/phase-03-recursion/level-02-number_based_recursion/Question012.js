// Reverse a number recursively.

function reverseNumber(number) {
let value = Math.abs(number);
let reversed = 0;
do {
reversed = reversed * 10 + value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return number < 0 ? -reversed : reversed;
}

// Question 12: : Reverse a number recursively.
let number = 1234;
console.log("Reverse = " + reverseNumber(number));
