// Find the second largest element in an array.

const numbers = [4, -2, 7, 0, 7, 3];
let largest = Number.MIN_SAFE_INTEGER, second = Number.MIN_SAFE_INTEGER;
for (const number of numbers) {{
if (number > largest) {{
second = largest;
largest = number;
}} else if (number > second && number != largest) {{
second = number;
}}
}}
console.log("Second largest = " + second);
