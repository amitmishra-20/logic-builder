// Print a pattern where each row i prints i*i.

let rows = 5;
for (let row = 1; row <= rows; row++) {
for (let col = 1; col <= row; col++) console.log((row * row) + " ");
    console.log();
}
