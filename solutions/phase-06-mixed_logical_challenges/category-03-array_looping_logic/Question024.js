// Reverse an array in-place.

function printArray(values) {
for (const value of values) console.log(value + " ");
    console.log();
}

// Question 24: : Reverse an array in-place.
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
