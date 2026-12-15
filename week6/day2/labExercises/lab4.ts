export {};

interface Customer {
    id: number;
    name: string;
    email: string;
    password: string;
}

// Use Pick
type PickedCustomer = Pick<Customer, "name"|"email">;

// Use Omit
type OmittedCustomer = Omit<Customer, "password">;

// Create objects
const contactInfo : PickedCustomer = {
    name: "Priya",
    email: "priya@gmail.com"
};

const publicInfo : OmittedCustomer = {
    id: 101,
    name : "Priya",
    email : "priya@gmail.com"
};

// Display details
console.log("Contact Information:");
console.log(`Name: ${contactInfo.name}`);
console.log(`Email: ${contactInfo.name}`);
console.log();
console.log("Customer Public Information");
console.log(`ID: ${publicInfo.id}`);
console.log(`Name: ${publicInfo.name}`);
console.log(`Email: ${publicInfo.email}`);
