// Find the second smallest element in an array.

const numbers = [4, -2, 7, 0, 7, 3];
let smallest = Infinity, second = Infinity;
for (const number of numbers) {{
if (number < smallest) {{
second = smallest;
smallest = number;
}} else if (number < second && number != smallest) {{
second = number;
}}
}}
console.log("Second smallest = " + second);
