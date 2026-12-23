// Check whether a number is a perfect square (without using the square root function).

let number = 49;
let perfectSquare = false;
for (let i = 1; i * i <= number; i++) {
if (i * i == number) {
perfectSquare = true;
break;
}
}
console.log(perfectSquare ? "Perfect square" : "Not a perfect square");
