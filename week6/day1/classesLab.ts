export {};

// Task 1: A Basic Class

class Book {
    title: string = "";
    author: string = "";

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    getInfo() : string {
        return `${this.title} by ${this.author}`;
    }
}

let b1 = new Book("TypeScript Basics", "Asha");
console.log(b1.getInfo());


// Task 2: Access modifiers and readonly
class LibraryMember {
    readonly memberId : string = "";
    private borrowedCount : number = 0;
    
    constructor(memberId : string) {
        this.memberId = memberId;
    }

    borrow() {
        if (this.borrowedCount >= 3) {
            console.log("Limit reached: you can only borrow only 3 books");
        } else {
            this.borrowedCount += 1;
        }
        
    }

    getBorrowedCount() : number {
        return this.borrowedCount;
    }
}

let l1 = new LibraryMember("M-101");
l1.borrow();
l1.borrow();
l1.borrow();
l1.borrow();
console.log(`${l1.memberId} has borrowed ` + l1.getBorrowedCount());
//l1.memberId = 45;  cannot assign to memberId because it's a readdonly property.
//console.log(l1.borrowedCount) property 'borrowedCount' is private and only accessible within the 'LibraryMember' class


// Task 3: Parameter properties

class Laptop {
    public brand : string = "";
    private price : number = 0;

    constructor(brand : string, price : number) {
        this.brand = brand;
        this.price = price;
    }

    priceAfterDiscount(percent : number) : number {
        return this.price * (1 - (percent / 100));
    }
}

let c1 = new Laptop("Dell", 50000);
console.log(`${c1.brand} after 10% discount: ${c1.priceAfterDiscount(10)}`);


// Task 4: Getters and setters
class Result {
    private _score : number = 0;

    set score(value : number) {
        if (value < 0 || value > 100) {
            console.log(`Invalid score: ${value}`);
        } else {
            this._score = value;
        }
    }

    get grade() : string {
        if (this._score >= 90) {
            return "A";
        } else if (this._score >= 75) {
            return "B";
        } else if (this._score >= 50) {
            return "C";
        } else {
            return "F";
        }
    }
}
let r1 = new Result();
r1.score = 120;
r1.score = 82;
console.log("Grade:", r1.grade);


// Task 5: Static members

class IdGenerator {
    static nextId : number = 1;

    static generate() : string {
        let num : number = this.nextId;
        this.nextId++;
        return `EMP-${num}`;
    }
}

console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());


// Task 6: Inheritance with extends and super

class Employee {
    name : string = "";
    salary : number = 0;

    constructor(name : string, salary : number) {
        this.name = name;
        this.salary = salary;
    }

    describe() : string {
        return `${this.name} earns ₹${this.salary}`;
    }
}

class Manager extends Employee {
    teamSize : number = 0;

    constructor(name : string, salary : number, teamSize : number) {
        super(name, salary);
        this.teamSize = teamSize;
    }

    describe() : string {
        return super.describe() + ` and manages ${this.teamSize} people`;
    }
}

let emp1 = new Employee("Ravi", 40000);
let man1 = new Manager("Meera", 90000, 5);
console.log(emp1.describe());
console.log(man1.describe());


// Task 7: Abstract classes

abstract class Vehicle {
    name : string = "";

    constructor(name : string) {
        this.name = name;
    }

    abstract wheels() : number;

    info() : string {
        return `${this.name} has ${this.wheels()} wheels`;
    }
}

class Car extends Vehicle {
    numWheels : number = 4;

    constructor(name : string) {
        super(name);
    }

    wheels() : number {
        return this.numWheels;
    }
}

class Bike extends Vehicle {
    numWheels : number = 2;

    constructor(name : string) {
        super(name);
    }

    wheels() : number {
        return this.numWheels;
    }
}

const vehicles : Vehicle[] = [new Car("Swift"), new Bike('Pulsar')];
vehicles.forEach((vehicle) => console.log(vehicle.info()));


// Task 8: Implementing an interface

interface Payable {
    pay(amount : number) : string;
}

class UpiPayment implements Payable {
    upiID : string = "";

    constructor(id : string) {
        this.upiID = id;
    }

    pay(amount : number) : string {
        return `Paid ₹${amount} using UPI (${this.upiID})`;
    }
}

class CardPayment implements Payable {
    lastFourDigits : number = 0;

    constructor(digits : number) {
        this.lastFourDigits = digits;
    }

    pay (amount : number) : string {
        return `Paid ₹${amount} using card ending ${this.lastFourDigits}`;
    }
}

const payments : Payable[] = [new UpiPayment("asha@okbank"), new CardPayment(4321)];
payments.forEach(p => console.log(p.pay(500)));


// THINK ABOUT IT
/*

An abstract class is a class blueprint that can contain real implementation of code, and a subclass can extend only one class.
An interface is a contract that contains no runtime implementations, and a class can implement multiple interfaces.

*/
