// Check if the array is sorted in ascending order.

const numbers = [1, 2, 3, 4];
let sorted = true;
for (let i = 1; i < numbers.length; i++) if (numbers[i] < numbers[i - 1]) sorted = false;
console.log(sorted ? "Ascending" : "Not ascending");
