// Take a 3-digit number and determine if the middle digit is the largest, smallest, or

let number = 582;
let hundreds = number / 100;
let middle = (Math.trunc(number / 10)) % 10;
let ones = number % 10;
if (middle > hundreds && middle > ones) console.log("Middle digit is largest");
else if (middle < hundreds && middle < ones) console.log("Middle digit is smallest");
else console.log("Middle digit is neither");
