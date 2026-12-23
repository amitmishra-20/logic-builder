// Create a frequency array of numbers (count occurrence of each number).

const numbers = [4, -2, 7, 0, 7, 3];
let visited = Array(numbers.length).fill(false);
for (let i = 0; i < numbers.length; i++) {{
if (visited[i]) continue;
let count = 1;
for (let j = i + 1; j < numbers.length; j++) {{
if (numbers[i] == numbers[j]) {{
visited[j] = true;
count++;
}}
}}
    console.log(numbers[i] + " -> " + count);
}}
