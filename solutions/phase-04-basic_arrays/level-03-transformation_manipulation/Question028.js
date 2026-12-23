// Rotate an array by one position to the right.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 28: : Rotate an array by one position to the right.
const numbers = [4, -2, 7, 0, 7, 3];
let last = numbers[numbers.length - 1];
for (let i = numbers.length - 1; i > 0; i--) numbers[i] = numbers[i - 1];
numbers[0] = last;
printArray(numbers);
