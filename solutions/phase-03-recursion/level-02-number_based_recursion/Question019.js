// Calculate the sum of first n odd numbers recursively.

function printOddRecursive(current, n) {
if (current > n) return;
if (current % 2 != 0) console.log(current);
printOddRecursive(current + 1, n);
}

// Question 19: : Calculate the sum of first n odd numbers recursively.
printOddRecursive(1, 10);
