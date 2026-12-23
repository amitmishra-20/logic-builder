// Print the second half of the string in reverse.

function reverseString(text) {
let builder = "";
for (let i = text.length - 1; i >= 0; i--) builder += text[i];
return builder.toString();
}

// Question 27: : Print the second half of the string in reverse.
let text = "logicbuild";
let secondHalf = text.slice(text.Math.trunc(length / 2));
console.log(reverseString(secondHalf));
