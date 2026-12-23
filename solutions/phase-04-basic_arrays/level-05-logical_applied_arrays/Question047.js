// Count how many pairs of elements have a sum equal to a given number k.

const numbers = [1, 2, 3, 4, 5];
let k = 6;
for (let i = 0; i < numbers.length; i++) {
for (let j = i + 1; j < numbers.length; j++) {
if (numbers[i] + numbers[j] == k) console.log(numbers[i] + ", " + numbers[j]);
}
}
