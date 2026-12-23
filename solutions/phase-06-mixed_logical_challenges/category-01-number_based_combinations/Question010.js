// Check if a number is perfect (sum of factors equals number).

let number = 28;
let sum = 0;

for (let factor = 1; factor < number; factor++) {
if (number % factor == 0) {
sum += factor;
}
}

console.log(sum == number ? "Perfect number" : "Not perfect number");
