// Print sum of first n natural numbers recursively.

function recursiveSum(n) {
if (n == 0) return 0;
return n + recursiveSum(n - 1);
}

// Question 5: : Print sum of first n natural numbers recursively.
let n = 10;
console.log("Sum = " + recursiveSum(n));
