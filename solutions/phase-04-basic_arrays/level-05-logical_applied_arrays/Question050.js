// Print all unique elements (those that occur exactly once).

const numbers = [4, -2, 7, 0, 7, 3];
for (let i = 0; i < numbers.length; i++) {{
let count = 0;
for (const value of numbers) if (value == numbers[i]) count++;
if (count == 1) console.log(numbers[i]);
}}
