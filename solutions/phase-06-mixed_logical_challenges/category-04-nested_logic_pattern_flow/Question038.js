// Print Pascal’s triangle up to N rows.

let rows = 5;
for (let row = 0; row < rows; row++) {
let value = 1;
for (let col = 0; col <= row; col++) {
        process.stdout.write(String(value + " "));
value = value * (row - col) / (col + 1);
}
    console.log();
}
