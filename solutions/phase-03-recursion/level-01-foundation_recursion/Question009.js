// Print Fibonacci series up to n terms recursively.

let terms = 10;
let first = 0, second = 1;
for (let count = 1; count <= terms; count++) {
    process.stdout.write(String(first + " "));
let next = first + second;
first = second;
second = next;
}
console.log();
