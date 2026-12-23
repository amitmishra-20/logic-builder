// Convert a string to uppercase recursively.

function toUpperRecursive(text, index) {
if (index == text.length) return "";
return text[index].toUpperCase() + toUpperRecursive(text, index + 1);
}

// Question 39: : Convert a string to uppercase recursively.
console.log(toUpperRecursive("logic", 0));
