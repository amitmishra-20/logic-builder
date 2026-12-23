// Calculate power of a number (xⁿ) using recursion.

function power(x, n) {
if (n == 0) return 1;
return x * power(x, n - 1);
}

// Question 7: : Calculate power of a number (x^n) using recursion.
let x = 2, n = 5;
console.log("Power = " + power(x, n));
