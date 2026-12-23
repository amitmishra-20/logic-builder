// Print the reverse of a given number.

function reverseNumber(number) {
let value = Math.abs(number);
let reversed = 0;
do {
reversed = reversed * 10 + value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return number < 0 ? -reversed : reversed;
}

// Question 12: : Print the reverse of a given number.
let number = 12345;
console.log("Reverse = " + reverseNumber(number));
