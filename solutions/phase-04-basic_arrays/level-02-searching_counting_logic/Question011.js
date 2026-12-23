// Input an element x — check if it exists in the array.

const numbers = [4, -2, 7, 0, 7, 3];
let x = 7;
let found = false;
for (const number of numbers) if (number == x) found = true;
console.log(found ? "Exists" : "Does not exist");
