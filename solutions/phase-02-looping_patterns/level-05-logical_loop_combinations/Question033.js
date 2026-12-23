// Print all numbers that are palindromes between 1–500. 4. Print numbers between 1–100 whose digits add up to a multiple of 3. 5. Find the smallest and largest digit in a given number.

function reverseNumber(number) {
let value = Math.abs(number);
let reversed = 0;
do {
reversed = reversed * 10 + value % 10;
value = Math.trunc(value / 10);
} while (value > 0);
return number < 0 ? -reversed : reversed;
}

function isPalindromeNumber(number) {
return Math.abs(number) == Math.abs(reverseNumber(number));
}

// Question 33: : Print all numbers that are palindromes between 1-500.
for (let number = 1; number <= 500; number++) if (isPalindromeNumber(number)) console.log(number);
