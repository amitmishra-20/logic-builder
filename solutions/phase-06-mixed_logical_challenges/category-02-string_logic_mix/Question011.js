// Check if two strings are anagrams (without using collections).

let first = "listen";
let second = "silent";
let frequency = Array(256).fill(0);
for (let i = 0; i < first.length; i++) frequency[first[i]]++;
for (let i = 0; i < second.length; i++) frequency[second[i]]--;
let anagram = first.length == second.length;
for (const value of frequency) if (value != 0) anagram = false;
console.log(anagram ? "Anagram" : "Not anagram");
