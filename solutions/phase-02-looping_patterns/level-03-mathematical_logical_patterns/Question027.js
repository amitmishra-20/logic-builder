// Find the sum of all factors of a number.

let number = 36;
let sum = 0;
for (let factor = 1; factor <= number; factor++) if (number % factor == 0) sum += factor;
console.log("Factor sum = " + sum);
