// Print reverse triangle pattern recursively.

function printStars(n) {
if (n == 0) return;
    process.stdout.write(String("*"));
printStars(n - 1);
}

function printTriangleBottomUp(row) {
if (row == 0) return;
printStars(row);
    console.log();
printTriangleBottomUp(row - 1);
}

// Question 26: : Print reverse triangle pattern recursively.
printTriangleBottomUp(5);
