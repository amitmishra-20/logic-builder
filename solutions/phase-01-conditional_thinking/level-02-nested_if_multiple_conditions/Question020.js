// Take a month number (1–12) and print the number of days in that month (ignore leap years).

let year = 2024;
if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) console.log("Leap year");
else console.log("Not a leap year");
