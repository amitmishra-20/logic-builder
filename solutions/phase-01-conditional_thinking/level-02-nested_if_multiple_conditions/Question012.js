// If the sides form a valid triangle, determine whether it is equilateral, isosceles, or scalene.

let a = 5, b = 5, c = 8;
if (a + b > c && a + c > b && b + c > a) {
if (a == b && b == c) console.log("Equilateral");
else if (a == b || b == c || a == c) console.log("Isosceles");
else console.log("Scalene");
} else {
    console.log("Invalid triangle");
}
