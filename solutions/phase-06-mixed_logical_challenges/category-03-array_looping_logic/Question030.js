// Find the sum of all elements at odd indices.

const numbers = [4, -2, 7, 0, 7, 3];
let sum = 0;
for (let i = 1; i < numbers.length; i += 2) sum += numbers[i];
console.log("Sum = " + sum);
