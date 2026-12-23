// Find the sum of odd elements only.

const numbers = [4, -2, 7, 0, 7, 3];
let sum = 0;
for (const number of numbers) if (number % 2 != 0) sum += number;
console.log("Odd sum = " + sum);
