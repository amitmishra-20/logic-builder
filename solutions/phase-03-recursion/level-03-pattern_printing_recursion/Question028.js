// Print numbers in increasing and decreasing order in same function.

function nCr(n, r) {
if (r == 0 || r == n) return 1;
return nCr(n - 1, r - 1) + nCr(n - 1, r);
}

// Question 28: : Print numbers in increasing and decreasing order in same function.
console.log("nCr = " + nCr(5, 2));
