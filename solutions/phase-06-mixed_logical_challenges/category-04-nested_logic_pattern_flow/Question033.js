// Print all subarrays of a given array.

const numbers = [1, 2, 3];
for (let start = 0; start < numbers.length; start++) {
for (let end = start; end < numbers.length; end++) {
for (let i = start; i <= end; i++) console.log(numbers[i] + " ");
        console.log();
}
}
