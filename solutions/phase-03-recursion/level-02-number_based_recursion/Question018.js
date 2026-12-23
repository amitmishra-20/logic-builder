// Calculate the sum of first n even numbers recursively.

function printEvenRecursive(current, n) {
if (current > n) return;
if (current % 2 == 0) console.log(current);
printEvenRecursive(current + 1, n);
}

// Question 18: : Calculate the sum of first n even numbers recursively.
printEvenRecursive(1, 10);
