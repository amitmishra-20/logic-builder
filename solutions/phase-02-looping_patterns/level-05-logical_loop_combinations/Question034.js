// Print numbers between 1–100 whose digits add up to a multiple of 3.

function sumDigits(number) {
let value = Math.abs(number);
let sum = 0;
do {
sum += value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return sum;
}

// Question 34: : Print numbers between 1-100 whose digits add up to a multiple of 3.
for (let number = 1; number <= 100; number++) if (sumDigits(number) % 3 == 0) console.log(number);
