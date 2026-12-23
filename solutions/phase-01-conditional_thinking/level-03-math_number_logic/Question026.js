// Take coordinates (x, y) and determine which quadrant the point lies in.

let x = -4, y = 6;
if (x > 0 && y > 0) console.log("Quadrant I");
else if (x < 0 && y > 0) console.log("Quadrant II");
else if (x < 0 && y < 0) console.log("Quadrant III");
else if (x > 0 && y < 0) console.log("Quadrant IV");
else console.log("Point lies on an axis or origin");
