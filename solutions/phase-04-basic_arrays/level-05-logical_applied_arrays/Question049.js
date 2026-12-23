// Print the frequency of each distinct element.

const numbers = [4, 7, 4, 2, 7, 9, 2];
let visited = Array(numbers.length).fill(false);

for (let i = 0; i < numbers.length; i++) {
if (visited[i]) {
continue;
}

let count = 1;
for (let j = i + 1; j < numbers.length; j++) {
if (numbers[i] == numbers[j]) {
count++;
visited[j] = true;
}
}

    console.log(numbers[i] + " appears " + count + " times");
}
