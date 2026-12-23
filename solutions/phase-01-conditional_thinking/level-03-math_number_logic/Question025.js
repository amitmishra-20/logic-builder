// Check if a number is a multiple of 7 or ends with 7. 6. Take coordinates (x, y) and determine which quadrant the point lies in.

let number = 147;
if (number % 7 == 0 || Math.abs(number) % 10 == 7) console.log("Matches condition");
else console.log("Does not match condition");
