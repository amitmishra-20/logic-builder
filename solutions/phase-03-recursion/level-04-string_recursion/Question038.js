// Print the string in reverse order recursively (without using loops).

function printReverseRecursive(text, index) {
if (index == text.length) return;
printReverseRecursive(text, index + 1);
    process.stdout.write(String(text[index]));
}

// Question 38: : Print the string in reverse order recursively (without using loops).
printReverseRecursive("logic", 0);
console.log();
