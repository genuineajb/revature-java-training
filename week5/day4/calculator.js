function addition(a, b) {
    console.log(a + b);
}

function subtraction(a, b) {
    console.log(a - b);
}

function multiplication(a, b) {
    console.log(a * b);
}

function division(a, b) {
    console.log(a / b);
}

function calculator(a, b, callback) {
    console.log("Starting calculator operation");
    callback(a, b);
}

calculator(27, 3, addition);
calculator(27, 3, subtraction);
calculator(27, 3, multiplication);
calculator(27, 3, division);
