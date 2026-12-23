// Count how many elements are even at an even index.

const numbers = [4, -2, 7, 0, 7, 3];
let count = 0;
for (let i = 0; i < numbers.length; i += 2) if (numbers[i] % 2 == 0) count++;
console.log("Count = " + count);
