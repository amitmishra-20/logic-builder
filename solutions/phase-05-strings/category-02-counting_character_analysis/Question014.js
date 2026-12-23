// Find the frequency of each character in a string (without using a map).

let text = "banana";
let visited = Array(text.length).fill(false);
for (let i = 0; i < text.length; i++) {
if (visited[i]) continue;
let count = 1;
for (let j = i + 1; j < text.length; j++) {
if (text[i] == text[j]) {
visited[j] = true;
count++;
}
}
    console.log(text[i] + " -> " + count);
}
