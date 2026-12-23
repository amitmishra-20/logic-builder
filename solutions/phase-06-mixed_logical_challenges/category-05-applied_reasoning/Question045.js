// Count how many times a coin lands on heads/tails (use random).

let results = ["H", "T", "H", "H", "T"];
let heads = 0, tails = 0;
for (const result of results) {
if (result === "H") heads++;
else tails++;
}
console.log("Heads = " + heads + ", Tails = " + tails);
