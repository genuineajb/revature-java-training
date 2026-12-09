function gradeCalculator(marks) {
    switch (true) {
        case marks >= 90:
            return "A";
        case marks >= 75:
            return "B";
        case marks >= 50:
            return "C";
        default:
            return "Fail";
    }
}

console.log(`What grade is a 90: ${gradeCalculator(90)}`);
console.log(`What grade is a 81: ${gradeCalculator(81)}`);
console.log(`What grade is a 54: ${gradeCalculator(54)}`);
console.log(`What grade is a 30: ${gradeCalculator(30)}`);
