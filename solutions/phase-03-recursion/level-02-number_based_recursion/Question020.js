// Find nCr (Combination formula) recursively using Pascal’s relation.

function nCr(n, r) {
if (r == 0 || r == n) return 1;
return nCr(n - 1, r - 1) + nCr(n - 1, r);
}

// Question 20: : Find nCr (Combination formula) recursively using Pascal's relation.
console.log("nCr = " + nCr(5, 2));
