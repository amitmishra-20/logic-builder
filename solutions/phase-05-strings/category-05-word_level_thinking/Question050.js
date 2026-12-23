// Remove extra spaces between words (normalize spacing).

let sentence = "logic   building   is   fun";
console.log(sentence.trim().replaceAll("\\s+", " "));
