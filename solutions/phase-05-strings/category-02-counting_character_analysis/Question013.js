// Count how many uppercase and lowercase letters a string has.

let text = "CodeN";
let upper = 0, lower = 0;
for (let i = 0; i < text.length; i++) {
let ch = text[i];
if ((ch >= 'A' && ch <= 'Z')) upper++;
else if ((ch >= 'a' && ch <= 'z')) lower++;
}
console.log("Uppercase = " + upper + ", Lowercase = " + lower);
