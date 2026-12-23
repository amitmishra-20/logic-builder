// Print pattern of numbers recursively (1 to n each row).

function printNumberPattern(row, n) {
if (row > n) return;
for (let i = 1; i <= row; i++) console.log(i + " ");
    console.log();
printNumberPattern(row + 1, n);
}

// Question 25: : Print pattern of numbers recursively (1 to n each row).
printNumberPattern(1, 5);
