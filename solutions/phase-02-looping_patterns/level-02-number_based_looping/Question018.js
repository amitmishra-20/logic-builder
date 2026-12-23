// Check if a number is prime or not.

function isPrime(number) {
if (number <= 1) return false;
for (let divisor = 2; divisor * divisor <= number; divisor++) {
if (number % divisor == 0) return false;
}
return true;
}

// Question 18: : Check if a number is prime or not.
let number = 29;
console.log(isPrime(number) ? "Prime" : "Not prime");
