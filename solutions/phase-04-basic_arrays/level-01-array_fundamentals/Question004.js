// Find the maximum element in an array.

function max(values) {
let answer = values[0];
for (const value of values) if (value > answer) answer = value;
return answer;
}

// Question 4: : Find the maximum element in an array.
const numbers = [4, -2, 7, 0, 7, 3];
console.log("Maximum = " + max(numbers));
