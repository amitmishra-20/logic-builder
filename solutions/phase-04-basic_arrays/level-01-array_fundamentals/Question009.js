// Find the index of the minimum element.

const numbers = [4, -2, 7, 0, 9, 3];
let minIndex = 0;

for (let i = 1; i < numbers.length; i++) {
if (numbers[i] < numbers[minIndex]) {
minIndex = i;
}
}

console.log("Index of minimum = " + minIndex);
