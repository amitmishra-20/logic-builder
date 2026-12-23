// Find the count of prime numbers in the array.

function isPrime(number) {
if (number <= 1) return false;
for (let divisor = 2; divisor * divisor <= number; divisor++) {
if (number % divisor == 0) return false;
}
return true;
}

// Question 18: : Find the count of prime numbers in the array.
const numbers = [4, -2, 7, 0, 7, 3];
let count = 0;
for (const number of numbers) if (isPrime(number)) count++;
console.log("Prime count = " + count);
