function arrayOperations(arr) {
    let sumOfArray = arr.reduce((sum, y) => sum + y, 0);
    let largestElement = arr.sort((x, y) => y - x)[0];
    let evenArray = arr.filter(x => x % 2 === 0);
    console.log(`Sum of all elements: ${sumOfArray}`);
    console.log(`The largest element: ${largestElement}`);
    console.log(`Array with only the even numbers: ${evenArray}`);
}

testArray = [22, 5, 13, 16, 8];
console.log(`Testing arrayOperations with ${testArray}`);
arrayOperations(testArray);
