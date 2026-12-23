// Take day and month and check if it forms a valid calendar date (ignoring leap years).

let year = 2024;
if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) console.log("Leap year");
else console.log("Not a leap year");
