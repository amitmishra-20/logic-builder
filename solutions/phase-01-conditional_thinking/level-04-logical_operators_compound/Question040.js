// Take a password string and check basic rules (length ≥ 8 and contains at least one digit).

let password = "Code123!";
let hasDigit = false, hasUpper = false, hasLower = false, hasSpecial = false;
for (let i = 0; i < password.length; i++) {
let ch = password[i];
if (/\d/.test(ch)) hasDigit = true;
else if ((ch >= 'A' && ch <= 'Z')) hasUpper = true;
else if ((ch >= 'a' && ch <= 'z')) hasLower = true;
else hasSpecial = true;
}
if (password.length >= 8 && hasDigit && hasUpper && hasLower && hasSpecial) console.log("Valid password");
else console.log("Invalid password");
