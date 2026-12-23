// Take a 3-digit number and check if the sum of the first and last digit equals the middle digit.

let number = 582;
let hundreds = number / 100;
let middle = (Math.trunc(number / 10)) % 10;
let ones = number % 10;
if (middle > hundreds && middle > ones) console.log("Middle digit is largest");
else if (middle < hundreds && middle < ones) console.log("Middle digit is smallest");
else console.log("Middle digit is neither");
