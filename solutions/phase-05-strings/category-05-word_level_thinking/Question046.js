// Print all words that start and end with the same letter.

let sentence = "area code civic";
for (const word of sentence.trim().split(/\s+/)) {
if (word[0] == word[word.length - 1]) console.log(word);
}
