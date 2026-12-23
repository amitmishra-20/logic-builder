// Count how many elements are greater than the average of the array.

const numbers = [4, -2, 7, 0, 7, 3];
let sum = 0;
for (const number of numbers) sum += number;
console.log("Average = " + (sum / numbers.length));
