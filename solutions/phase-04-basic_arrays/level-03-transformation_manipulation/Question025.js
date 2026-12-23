// Swap the first and last elements of the array.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 25: : Swap the first and last elements of the array.
const numbers = [4, -2, 7, 0, 7, 3];
let temp = numbers[0];
numbers[0] = numbers[numbers.length - 1];
numbers[numbers.length - 1] = temp;
printArray(numbers);
