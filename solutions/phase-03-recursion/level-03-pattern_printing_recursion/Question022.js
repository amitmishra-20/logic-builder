// Print a square of stars recursively (n×n).

function printStars(n) {
if (n == 0) return;
    process.stdout.write(String("*"));
printStars(n - 1);
}

function printStarSquare(rows, columns) {
if (rows == 0) return;
printStars(columns);
    console.log();
printStarSquare(rows - 1, columns);
}

// Question 22: : Print a square of stars recursively (n x n).
printStarSquare(5, 5);
