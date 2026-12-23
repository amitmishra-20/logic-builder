// Print the sum of all odd digits and even digits separately in a number.

let n = 20;
let sum = 0;
for (let number = 1; number <= n; number++) if (number % 2 != 0) sum += number;
console.log("Odd sum = " + sum);
