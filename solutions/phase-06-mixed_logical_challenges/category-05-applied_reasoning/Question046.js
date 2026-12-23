// Print frequency of each digit in a number.

let number = 122333045;
let frequency = Array(10).fill(0);
let value = number;

while (value > 0) {
let digit = value % 10;
frequency[digit]++;
value = Math.trunc(value / 10);
}

for (let digit = 0; digit < frequency.length; digit++) {
if (frequency[digit] > 0) {
        console.log(digit + " appears " + frequency[digit] + " times");
}
}
