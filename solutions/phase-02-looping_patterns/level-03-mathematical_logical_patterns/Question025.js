// Find LCM of two numbers using loops.

let first = 12, second = 18;
let a = first, b = second;
while (b != 0) {
let remainder = a % b;
a = b;
b = remainder;
}
let lcm = Math.abs(first * second) / Math.abs(a);
console.log("LCM = " + lcm);
