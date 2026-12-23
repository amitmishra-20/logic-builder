// Find the last occurrence of a given number.

const numbers = [4, 7, 2, 7, 9, 7];
let target = 7;
let lastIndex = -1;

for (let i = 0; i < numbers.length; i++) {
if (numbers[i] == target) {
lastIndex = i;
}
}

console.log("Last occurrence = " + lastIndex);
