// Check if all elements in an array are unique.

const numbers = [4, -2, 7, 0, 7, 3];
let unique = true;
for (let i = 0; i < numbers.length; i++) {{
for (let j = i + 1; j < numbers.length; j++) {{
if (numbers[i] == numbers[j]) unique = false;
}}
}}
console.log(unique ? "All unique" : "Duplicates found");
