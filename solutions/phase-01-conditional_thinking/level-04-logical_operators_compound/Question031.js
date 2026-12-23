// Take a character and check if it is a letter, a digit, or neither.

let ch = '9';
if (/[A-Za-z]/.test(ch)) console.log("Letter");
else if (/\d/.test(ch)) console.log("Digit");
else console.log("Neither");
