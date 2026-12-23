// Print only even numbers from 1 to n recursively.

function printIncreasing(current, n) {
if (current > n) return;
    console.log(current);
printIncreasing(current + 1, n);
}

// Question 3: : Print only even numbers from 1 to n recursively.
printIncreasing(1, 5);
