// Print all prime numbers between 1 and N.

function isPrime(number) {
if (number <= 1) return false;
for (let divisor = 2; divisor * divisor <= number; divisor++) {
if (number % divisor == 0) return false;
}
return true;
}

// Question 7: : Print all prime numbers between 1 and N.
let n = 100;
for (let number = 2; number <= n; number++) {
if (isPrime(number)) console.log(number);
}
