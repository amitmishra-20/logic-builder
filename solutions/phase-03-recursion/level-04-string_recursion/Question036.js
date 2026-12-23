// Remove all occurrences of a character from a string recursively.

function removeCharRecursive(text, index, target) {
if (index == text.length) return "";
let ch = text[index];
return (ch == target ? "" : ch) + removeCharRecursive(text, index + 1, target);
}

// Question 36: : Remove all occurrences of a character from a string recursively.
let text = "banana";
console.log(removeCharRecursive(text, 0, 'a'));
