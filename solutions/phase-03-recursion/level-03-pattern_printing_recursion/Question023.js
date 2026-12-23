// Print a triangle of stars recursively (top-down).

function printStars(n) {
if (n == 0) return;
    process.stdout.write(String("*"));
printStars(n - 1);
}

function printTriangleTopDown(row, n) {
if (row > n) return;
printStars(row);
    console.log();
printTriangleTopDown(row + 1, n);
}

// Question 23: : Print a triangle of stars recursively (top-down).
printTriangleTopDown(1, 5);
