// Remove all spaces from a string recursively.

function removeSpacesRecursive(text, index) {
if (index == text.length) return "";
let ch = text[index];
return (ch == ' ' ? "" : ch) + removeSpacesRecursive(text, index + 1);
}

// Question 34: : Remove all spaces from a string recursively.
let text = "lo g ic";
console.log(removeSpacesRecursive(text, 0));
