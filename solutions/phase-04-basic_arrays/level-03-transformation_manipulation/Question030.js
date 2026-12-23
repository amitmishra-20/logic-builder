// Copy one array to another manually.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 30: : Copy one array to another manually.
const numbers = [4, -2, 7, 0, 7, 3];
let copy = Array(numbers.length).fill(0);
for (let i = 0; i < numbers.length; i++) copy[i] = numbers[i];
printArray(copy);
