// Count how many even digits a number contains.

let number = 482671;
let value = number;
let count = 0;

while (value > 0) {
let digit = value % 10;
if (digit % 2 == 0) {
count++;
}
value = Math.trunc(value / 10);
}

console.log("Even digits = " + count);
