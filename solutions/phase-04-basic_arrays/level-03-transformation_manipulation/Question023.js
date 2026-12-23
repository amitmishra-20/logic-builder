// Replace every negative number with 0. 4. Replace all even numbers with 1 and all odd with 0. 5. Swap the first and last elements of the array.

const numbers = [4, -2, 7, -8, 0, 3];

for (let i = 0; i < numbers.length; i++) {
if (numbers[i] < 0) {
numbers[i] = 0;
}
}

for (const number of numbers) {
    process.stdout.write(String(number + " "));
}
console.log();
