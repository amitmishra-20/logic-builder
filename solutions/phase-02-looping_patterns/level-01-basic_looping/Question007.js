// Print the sum of all even numbers up to n.

let n = 20;
let sum = 0;
for (let number = 1; number <= n; number++) if (number % 2 == 0) sum += number;
console.log("Even sum = " + sum);
