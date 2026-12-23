// Check if one of two given numbers is a multiple of the other.

let first = 12, second = 36;
if (first != 0 && second % first == 0) console.log("Second is a multiple of first");
else if (second != 0 && first % second == 0) console.log("First is a multiple of second");
else console.log("No number is a multiple of the other");
