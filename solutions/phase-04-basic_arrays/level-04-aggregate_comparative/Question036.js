// Count how many elements are common between two arrays.

const first = [1, 2, 3, 4];
const second = [3, 4, 5];
for (const a of first) {
for (const b of second) {
if (a == b) console.log(a);
}
}
