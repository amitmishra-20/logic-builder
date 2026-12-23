// Print pattern of characters (A, AB, ABC, ...) recursively.

function printCharacterPattern(row, n) {
if (row > n) return;
for (let ch = 'A'; ch < 'A' + row; ch++) console.log(ch);
    console.log();
printCharacterPattern(row + 1, n);
}

// Question 30: : Print pattern of characters (A, AB, ABC, ...) recursively.
printCharacterPattern(1, 5);
