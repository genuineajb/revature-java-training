function factorial(n) {
    if (n == 0) {
        return 1;
    }
    let ans = 1;
    for (i = 1; i <= n; i++) {
        ans *= i;
    }
    return ans;
}

console.log(`What is 5!: ${factorial(5)}`);
console.log(`What is 7!: ${factorial(7)}`);
