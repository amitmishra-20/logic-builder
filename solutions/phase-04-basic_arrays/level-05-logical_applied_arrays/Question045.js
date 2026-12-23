// Find the difference between the largest and smallest element.

const numbers = [4, -2, 7, 0, 9, 3];
let largest = numbers[0];
let smallest = numbers[0];

for (const number of numbers) {
if (number > largest) {
largest = number;
}
if (number < smallest) {
smallest = number;
}
}

console.log("Difference = " + (largest - smallest));
