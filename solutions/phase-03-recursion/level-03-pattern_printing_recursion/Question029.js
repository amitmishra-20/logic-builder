// Print sum of series 1 + 2 + 3 + ... + n recursively and display each step.

function recursiveSeriesStep(n) {
if (n == 0) return 0;
let partial = recursiveSeriesStep(n - 1);
    console.log(partial + " + " + n + " = " + (partial + n));
return partial + n;
}

// Question 29: : Print sum of series 1 + 2 + 3 + ... + n recursively and display each step.
console.log("Total = " + recursiveSeriesStep(5));
