// Take a character and check whether it’s uppercase, lowercase, a digit, or a special character.

let ch = 'A';
if ((ch >= 'A' && ch <= 'Z')) console.log("Uppercase");
else if ((ch >= 'a' && ch <= 'z')) console.log("Lowercase");
else if (/\d/.test(ch)) console.log("Digit");
else console.log("Special character");
