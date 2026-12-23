// Print all characters of a string one by one recursively.

function printCharactersRecursive(text, index) {
if (index == text.length) return;
    console.log(text[index]);
printCharactersRecursive(text, index + 1);
}

// Question 37: : Print all characters of a string one by one recursively.
printCharactersRecursive("logic", 0);
