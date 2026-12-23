// Take the hour of the day (0–23) and print “Good Morning”, “Good Afternoon”, “Good Evening”, or “Good Night”.

let hour = 16;
if (hour >= 5 && hour < 12) console.log("Good Morning");
else if (hour >= 12 && hour < 17) console.log("Good Afternoon");
else if (hour >= 17 && hour < 21) console.log("Good Evening");
else console.log("Good Night");
