// Take electricity units consumed and calculate the bill as per slabs (using if-else).

let units = 250;
let bill;
if (units <= 100) bill = units * 5;
else if (units <= 200) bill = 100 * 5 + (units - 100) * 7;
else bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
console.log("Bill = " + bill);
