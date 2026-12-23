// Print numbers in a spiral-like pattern (conceptual dry run).

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 40: : Print numbers in a spiral-like pattern (conceptual dry run).
let n = 3;
const matrix = Array.from({ length: n }, () => Array(n).fill(0));
let value = 1, top = 0, bottom = n - 1, left = 0, right = n - 1;
while (top <= bottom && left <= right) {
for (let col = left; col <= right; col++) matrix[top][col] = value++;
top++;
for (let row = top; row <= bottom; row++) matrix[row][right] = value++;
right--;
for (let col = right; col >= left; col--) matrix[bottom][col] = value++;
bottom--;
for (let row = bottom; row >= top; row--) matrix[row][left] = value++;
left++;
}
for (const row of matrix) printArray(row);
