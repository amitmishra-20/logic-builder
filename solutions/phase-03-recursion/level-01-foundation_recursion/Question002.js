// Print numbers from n down to 1 using recursion.

function printDecreasing(n) {
if (n == 0) return;
    console.log(n);
printDecreasing(n - 1);
}

// Question 2: : Print numbers from n down to 1 using recursion.
printDecreasing(5);
