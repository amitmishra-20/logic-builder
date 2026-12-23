// Find the smallest and largest digit in a given number.

let number = 58231;
let value = Math.abs(number);
let smallest = 9, largest = 0;
do {
let digit = value % 10;
if (digit < smallest) smallest = digit;
if (digit > largest) largest = digit;
value = Math.trunc(value / 10);
} while (value > 0);
console.log("Smallest = " + smallest + ", Largest = " + largest);
