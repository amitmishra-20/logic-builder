// Replace all even numbers with 1 and all odd with 0.

const numbers = [4, -2, 7, -8, 0, 3];

for (let i = 0; i < numbers.length; i++) {
if (numbers[i] % 2 == 0) {
numbers[i] = 1;
} else {
numbers[i] = 0;
}
}

for (const number of numbers) {
    process.stdout.write(String(number + " "));
}
console.log();
