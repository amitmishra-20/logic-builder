// Merge two arrays into one.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 27: : Merge two arrays into one.
const first = [1, 2, 3];
const second = [4, 5];
let merged = Array(first.length + second.length).fill(0);
for (let i = 0; i < first.length; i++) merged[i] = first[i];
for (let i = 0; i < second.length; i++) merged[first.length + i] = second[i];
printArray(merged);
