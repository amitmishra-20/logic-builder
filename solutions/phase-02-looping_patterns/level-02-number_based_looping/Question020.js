// Print sum of first n terms of Fibonacci series.

let terms = 10;
let first = 0, second = 1;
for (let count = 1; count <= terms; count++) {
    process.stdout.write(String(first + " "));
let next = first + second;
first = second;
second = next;
}
console.log();
