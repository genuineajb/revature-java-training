class Student {

    #name;
    #rollNo;
    #marks;
    constructor(name, rollNo, marks) {
        this.#name = name;
        this.#rollNo = rollNo;
        this.#marks = marks;
    }

    getAverage() {
        let sumMarks = this.#marks.reduce((sum, x) => sum + x, 0);
        return sumMarks / 3;
    }

    displayDetails() {
        console.log(`Name: ${this.#name}`);
        console.log(`rollNo: ${this.#rollNo}`);
        console.log(`Marks: ${this.#marks}`);
        console.log(`Average Marks: ${this.getAverage()}`);
    }
}

let student = new Student("billy", 14, [80, 74, 95]);
student.displayDetails();
