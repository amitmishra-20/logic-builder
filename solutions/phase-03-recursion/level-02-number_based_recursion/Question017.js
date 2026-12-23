// Print digits of a number in words recursively (e.g., 123 → “one two three”).

function printDigitsInWords(number) {
let words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
if (number == 0) return;
printDigitsInWords(Math.trunc(number / 10));
    process.stdout.write(String(words[number % 10] + " "));
}

// Question 17: : Print digits of a number in words recursively (e.g., 123 -> "one two three").
printDigitsInWords(123);
console.log();
