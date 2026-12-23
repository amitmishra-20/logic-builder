// Convert a number to binary recursively.

function printBinary(number) {
if (number == 0) return;
printBinary(Math.trunc(number / 2));
    process.stdout.write(String(number % 2));
}

// Question 16: : Convert a number to binary recursively.
printBinary(13);
console.log();
