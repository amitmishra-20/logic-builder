// Take 5 numbers as input. If the user enters 0, skip it using continue. At the end, print the sum of all non-zero numbers entered.

const numbers = [10, 0, 5, 7, 0];
let sum = 0;
for (const number of numbers) {
if (number == 0) continue;
sum += number;
}
console.log("Sum = " + sum);
