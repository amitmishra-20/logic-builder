// Check if the array is sorted in descending order.

const numbers = [5, 4, 3, 2];
let sorted = true;
for (let i = 1; i < numbers.length; i++) if (numbers[i] > numbers[i - 1]) sorted = false;
console.log(sorted ? "Descending" : "Not descending");
