function calculateSimpleInterest(principal, rateOfInterest, timePeriod) {
    let simpleInterest = (principal * rateOfInterest * timePeriod) / 100;
    let totalAmount = principal + simpleInterest;
    console.log(`Simple Interest: ${simpleInterest}`);
    console.log(`Total Amount: ${totalAmount}`);
}

console.log("calculateSimpleInterest(500, 10, 4)");
calculateSimpleInterest(500, 10, 4);
