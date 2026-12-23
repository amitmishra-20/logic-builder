// Find element-wise sum of two arrays (A[i] + B[i]).

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 37: : Find element-wise sum of two arrays (A[i] + B[i]).
const a = [1, 2, 3];
const b = [4, 5, 6];
let result = Array(a.length).fill(0);
for (let i = 0; i < a.length; i++) result[i] = a[i] + b[i];
printArray(result);
