// Check whether a given integer is single-digit, double-digit, or multi-digit.

let number = 87;
let value = Math.abs(number);
if (value <= 9) console.log("Single-digit");
else if (value <= 99) console.log("Double-digit");
else console.log("Multi-digit");
