// Swap alternate elements (1st ↔ 2nd, 3rd ↔ 4th, etc.).

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 29: : Swap alternate elements (1st <-> 2nd, 3rd <-> 4th, etc.).
const numbers = [4, -2, 7, 0, 7, 3];
for (let i = 0; i + 1 < numbers.length; i += 2) {{
let temp = numbers[i];
numbers[i] = numbers[i + 1];
numbers[i + 1] = temp;
}}
printArray(numbers);
