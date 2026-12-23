// Generate Fibonacci series up to N using recursion.

function fibonacci(n) {
if (n == 0) {
return 0;
}
if (n == 1) {
return 1;
}
return fibonacci(n - 1) + fibonacci(n - 2);
}

// Question 39: : Generate Fibonacci series up to N using recursion.
let terms = 8;

for (let i = 0; i < terms; i++) {
    process.stdout.write(String(fibonacci(i) + " "));
}
console.log();
