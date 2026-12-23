// Print numbers from 1 to n using recursion.

function printIncreasing(current, n) {
if (current > n) return;
    console.log(current);
printIncreasing(current + 1, n);
}

// Question 1: : Print numbers from 1 to n using recursion.
printIncreasing(1, 5);
