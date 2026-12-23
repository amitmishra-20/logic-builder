// Reverse an array (without using built-in reverse).

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 26: : Reverse an array (without using built-in reverse).
const numbers = [4, -2, 7, 0, 7, 3];
let left = 0, right = numbers.length - 1;
while (left < right) {{
let temp = numbers[left];
numbers[left] = numbers[right];
numbers[right] = temp;
left++;
right--;
}}
printArray(numbers);
