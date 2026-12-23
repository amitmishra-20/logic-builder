// Shift all zeros to the end of the array.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 25: : Shift all zeros to the end of the array.
const numbers = [0, 4, 0, 5, 7, 0];
let index = 0;
for (const number of numbers) if (number != 0) numbers[index++] = number;
while (index < numbers.length) numbers[index++] = 0;
printArray(numbers);
