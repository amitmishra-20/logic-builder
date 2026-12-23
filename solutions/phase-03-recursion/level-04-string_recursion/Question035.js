// Replace all occurrences of a character (say ‘a’ → ‘x’) recursively.

function replaceCharRecursive(text, index, oldChar, newChar) {
if (index == text.length) return "";
let ch = text[index] == oldChar ? newChar : text[index];
return ch + replaceCharRecursive(text, index + 1, oldChar, newChar);
}

// Question 35: : Replace all occurrences of a character (say 'a' -> 'x') recursively.
let text = "banana";
console.log(replaceCharRecursive(text, 0, 'a', 'x'));
