// Print all prime numbers between 1 and 100. 8. Check if a number is prime or not.

function isPrime(number) {
if (number <= 1) return false;
for (let divisor = 2; divisor * divisor <= number; divisor++) {
if (number % divisor == 0) return false;
}
return true;
}

// Question 17: : Print all prime numbers between 1 and 100.
let n = 100;
for (let number = 2; number <= n; number++) {
if (isPrime(number)) console.log(number);
}
