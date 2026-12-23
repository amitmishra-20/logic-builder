// Find the maximum and minimum element in an array.

function max(values) {
let answer = values[0];
for (const value of values) if (value > answer) answer = value;
return answer;
}

function min(values) {
let answer = values[0];
for (const value of values) if (value < answer) answer = value;
return answer;
}

// Question 21: : Find the maximum and minimum element in an array.
const numbers = [4, -2, 7, 0, 7, 3];
console.log("Maximum = " + max(numbers));
console.log("Minimum = " + min(numbers));
