// Given marks of students, find how many passed (>= 40).

const marks = [35, 40, 76, 22, 90];
let passed = 0;
for (const mark of marks) if (mark >= 40) passed++;
console.log("Passed = " + passed);
