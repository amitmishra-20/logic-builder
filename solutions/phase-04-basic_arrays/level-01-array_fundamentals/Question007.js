// Count how many elements are even and odd.

const numbers = [4, -2, 7, 0, 7, 3];
let even = 0, odd = 0;
for (const number of numbers) {
if (number % 2 == 0) even++;
else odd++;
}
console.log("Even = " + even + ", Odd = " + odd);
