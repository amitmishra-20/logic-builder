// Reverse only characters, keeping digits in place.

let text = "a1b2c3";
let chars = text.split("");
let left = 0, right = chars.length - 1;
while (left < right) {
if (/\d/.test(chars[left])) left++;
else if (/\d/.test(chars[right])) right--;
else {
let temp = chars[left];
chars[left] = chars[right];
chars[right] = temp;
left++;
right--;
}
}
console.log(new String(chars));
