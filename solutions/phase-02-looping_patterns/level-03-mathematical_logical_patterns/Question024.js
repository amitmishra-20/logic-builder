// Find HCF (GCD) of two numbers using loops.

let first = 48, second = 18;
while (second != 0) {
let remainder = first % second;
first = second;
second = remainder;
}
console.log("GCD = " + Math.abs(first));
