// Find the minimum element in an array.

function min(values) {
let answer = values[0];
for (const value of values) if (value < answer) answer = value;
return answer;
}

// Question 5: : Find the minimum element in an array.
const numbers = [4, -2, 7, 0, 7, 3];
console.log("Minimum = " + min(numbers));
