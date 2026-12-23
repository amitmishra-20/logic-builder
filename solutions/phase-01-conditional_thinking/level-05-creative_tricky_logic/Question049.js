// Take two dates (day and month) and determine which one comes first in the calendar.

let day1 = 12, month1 = 5;
let day2 = 10, month2 = 6;
if (month1 < month2 || (month1 == month2 && day1 < day2)) console.log("First date comes first");
else if (month1 == month2 && day1 == day2) console.log("Both dates are same");
else console.log("Second date comes first");
