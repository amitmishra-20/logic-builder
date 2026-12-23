// Compare two arrays — check if they contain the same elements (ignore order).

const first = [1, 2, 3];
const second = [3, 2, 1];
let same = first.length == second.length;
let used = Array(second.length).fill(false);
for (let i = 0; i < first.length && same; i++) {
let found = false;
for (let j = 0; j < second.length; j++) {
if (!used[j] && first[i] == second[j]) {
used[j] = true;
found = true;
break;
}
}
if (!found) same = false;
}
console.log(same ? "Same elements" : "Different elements");
