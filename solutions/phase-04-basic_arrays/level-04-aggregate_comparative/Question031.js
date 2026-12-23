// Compare two arrays — check if they are equal (same elements & order).

const first = [1, 2, 3];
const second = [1, 2, 3];
let equal = first.length == second.length;
for (let i = 0; i < first.length && equal; i++) if (first[i] != second[i]) equal = false;
console.log(equal ? "Equal" : "Not equal");
