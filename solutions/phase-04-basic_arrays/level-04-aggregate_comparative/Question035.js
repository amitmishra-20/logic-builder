// Find elements that are in one array but not in the other.

const first = [1, 2, 3, 4];
const second = [3, 4, 5];
for (const a of first) {
let found = false;
for (const b of second) if (a == b) found = true;
if (!found) console.log(a);
}
