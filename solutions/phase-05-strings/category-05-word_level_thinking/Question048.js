// Capitalize the first letter of each word.

let sentence = "logic building is fun";
let result = "";
for (const word of sentence.trim().split(/\s+/)) {
result += word[0].toUpperCase() + word.slice(1).toLowerCase() + " ";
}
console.log(result.toString().trim());
