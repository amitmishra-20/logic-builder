// Count how many times a number appears consecutively in an array.

const numbers = [2, 2, 2, 3, 3, 4];
let target = 2, maxRun = 0, currentRun = 0;
for (const number of numbers) {
if (number == target) currentRun++;
else currentRun = 0;
if (currentRun > maxRun) maxRun = currentRun;
}
console.log("Longest consecutive count = " + maxRun);
