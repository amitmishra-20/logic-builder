// Count how many times a given element appears.

const numbers = [4, 7, 2, 7, 9, 7];
let target = 7;
let count = 0;

for (const number of numbers) {
if (number == target) {
count++;
}
}

console.log("Frequency = " + count);
