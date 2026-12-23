// Rotate an array by one position to the left.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 27: : Rotate an array by one position to the left.
const numbers = [4, -2, 7, 0, 7, 3];
let first = numbers[0];
for (let i = 0; i < numbers.length - 1; i++) numbers[i] = numbers[i + 1];
numbers[numbers.length - 1] = first;
printArray(numbers);
