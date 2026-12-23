// Check if a number is a perfect number.

function isPerfect(number) {
if (number <= 1) return false;
let sum = 1;
for (let factor = 2; factor <= Math.trunc(number / 2); factor++) {
if (number % factor == 0) sum += factor;
}
return sum == number;
}

// Question 16: : Check if a number is a perfect number.
let number = 28;
console.log(isPerfect(number) ? "Perfect number" : "Not perfect number");
