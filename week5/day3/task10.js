class Employee {

    #name;
    #id;
    #salary;
    constructor(name, id, salary) {
        this.#name = name;
        this.#id = id;
        this.#salary = salary;
    }

    get salary() {
        return this.#salary;
    }

    displayDetails() {
        console.log(`Name: ${this.#name}`);
        console.log(`ID: ${this.#id}`);
        console.log(`Salary: ${this.#salary}`);
    }

}


class PermanentEmployee extends Employee {

    #bonus;
    constructor(name, id, salary, bonus) {
        super(name, id, salary);
        this.#bonus = bonus;
    }

    displayDetails() {
        super.displayDetails();
        console.log(`Bonus: ${this.#bonus}`);
        console.log(`Total Salary: ${this.salary + this.#bonus}`);
    }
}

let newEmployee = new PermanentEmployee("Ryan", 1001, 70000, 5000);
newEmployee.displayDetails();
