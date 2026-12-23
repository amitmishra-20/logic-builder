// Print a line of n stars recursively.

function printStars(n) {
if (n == 0) return;
    process.stdout.write(String("*"));
printStars(n - 1);
}

// Question 21: : Print a line of n stars recursively.
printStars(5);
console.log();
