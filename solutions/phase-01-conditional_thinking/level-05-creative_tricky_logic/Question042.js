// Take three numbers and check if they can form a Pythagorean triplet.

let a = 3, b = 4, c = 5;
if (a * a + b * b == c * c || a * a + c * c == b * b || b * b + c * c == a * a) console.log("Pythagorean triplet");
else console.log("Not a Pythagorean triplet");
