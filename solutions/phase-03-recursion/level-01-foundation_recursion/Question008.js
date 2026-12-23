// Find nth Fibonacci number recursively.

function fibonacci(n) {
if (n <= 1) return n;
return fibonacci(n - 1) + fibonacci(n - 2);
}

// Question 8: : Find nth Fibonacci number recursively.
let n = 7;
console.log("Fibonacci = " + fibonacci(n));
