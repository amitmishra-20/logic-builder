// Count how many numbers are divisible by 3 and 5 both.

const numbers = [15, 9, 30, 22, 45, 10];
let count = 0;

for (const number of numbers) {
if (number % 3 == 0 && number % 5 == 0) {
count++;
}
}

console.log("Divisible by both 3 and 5 = " + count);
