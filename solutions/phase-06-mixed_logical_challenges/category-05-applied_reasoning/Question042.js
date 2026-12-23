// Take age inputs and count how many are adults, minors, seniors.

const ages = [12, 18, 35, 61, 8, 75];
let minors = 0;
let adults = 0;
let seniors = 0;

for (const age of ages) {
if (age < 18) {
minors++;
} else if (age >= 60) {
seniors++;
} else {
adults++;
}
}

console.log("Minors = " + minors);
console.log("Adults = " + adults);
console.log("Seniors = " + seniors);
