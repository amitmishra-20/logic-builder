// Take three numbers and print the median value (neither maximum nor minimum).

let a = 12, b = 5, c = 20;
let median;
if ((a >= b && a <= c) || (a >= c && a <= b)) median = a;
else if ((b >= a && b <= c) || (b >= c && b <= a)) median = b;
else median = c;
console.log("Median = " + median);
