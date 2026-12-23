// Take coordinates (x, y) and check if the point lies on the X-axis, Y-axis, or at the origin.

let x = 0, y = 5;
if (x == 0 && y == 0) console.log("Origin");
else if (y == 0) console.log("X-axis");
else if (x == 0) console.log("Y-axis");
else console.log("Not on an axis");
