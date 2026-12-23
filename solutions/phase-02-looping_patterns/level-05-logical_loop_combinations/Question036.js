// Print all numbers from 1–n whose binary representation has an even number of 1s.

let n = 30;
for (let number = 1; number <= n; number++) {
let value = number, ones = 0;
while (value > 0) {
if (value % 2 == 1) ones++;
value /= 2;
}
if (ones % 2 == 0) console.log(number);
}
