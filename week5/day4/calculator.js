function addition(a, b) {
    console.log("Addition called");
    return a + b;
}

function subtraction(a, b) {
    console.log("Subtraction called");
    return a - b;
}

function multiplication(a, b) {
    console.log("Multiplication called");
    return a * b;
}

function division(a, b) {
    console.log("Division called");
    return a / b;
}

function calculator(a, b, callback) {
    let result = callback(a, b);
    console.log(result);
}

calculator(27, 3, addition);
calculator(27, 3, subtraction);
calculator(27, 3, multiplication);
calculator(27, 3, division);
