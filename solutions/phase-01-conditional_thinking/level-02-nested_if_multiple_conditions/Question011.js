// Take three sides and check if they form a valid triangle.

let a = 3, b = 4, c = 5;
if (a + b > c && a + c > b && b + c > a) console.log("Valid triangle");
else console.log("Invalid triangle");
