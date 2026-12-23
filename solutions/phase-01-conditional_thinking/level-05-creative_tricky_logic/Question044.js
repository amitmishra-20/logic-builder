// Take time (hours and minutes) and print the smaller angle between the hour and minute hands.

let hours = 3;
let minutes = 30;
let hourAngle = (hours % 12) * 30 + minutes * 0.5;
let minuteAngle = minutes * 6;
let angle = Math.abs(hourAngle - minuteAngle);
if (angle > 180) angle = 360 - angle;
console.log("Smaller angle = " + angle);
