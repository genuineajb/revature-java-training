export {};

class Stack<T> {
    private arr : T[];

    constructor(arr : T[]) {
        this.arr = arr;
    }

    pushToArr(item: T) {
        this.arr.push(item);
    }

    popFromArr(): T | undefined {
        return this.arr.pop();
    }

    display(): T[] {
        return this.arr;
    }

}

const stackNum = new Stack<number>([1, 2, 3]);
const stackString = new Stack<string>(["Coding", "is", "so", "fun"]);

console.log(stackNum.display());
stackNum.pushToArr(4);
console.log(stackNum.display());
stackNum.popFromArr();
console.log(stackNum.display());

console.log(stackString.display());
stackString.pushToArr("period.");
console.log(stackString.display());
