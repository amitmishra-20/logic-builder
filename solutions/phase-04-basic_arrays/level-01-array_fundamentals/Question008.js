// Find the index of the maximum element.

const numbers = [4, -2, 7, 0, 9, 3];
let maxIndex = 0;

for (let i = 1; i < numbers.length; i++) {
if (numbers[i] > numbers[maxIndex]) {
maxIndex = i;
}
}

console.log("Index of maximum = " + maxIndex);
