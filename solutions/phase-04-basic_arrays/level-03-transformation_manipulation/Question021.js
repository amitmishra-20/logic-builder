// Create a new array containing squares of all numbers.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 21: : Create a new array containing squares of all numbers.
const numbers = [4, -2, 7, 0, 7, 3];
let squares = Array(numbers.length).fill(0);
for (let i = 0; i < numbers.length; i++) squares[i] = numbers[i] * numbers[i];
printArray(squares);
