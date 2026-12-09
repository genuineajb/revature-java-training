function largestOfThreeNumbers(a, b, c) {
    if (a > b && a > c) {
        return a;
    } else if (b > a && b > c) {
        return b;
    } else {
        return c;
    }
}

console.log("Which is the largest between 1, 2, and 3?");
console.log(`${largestOfThreeNumbers(1, 2, 3)}`);
