export {};

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

// Create ProductKeys using keyof
type ProductKeys = keyof Product;
let key1 : ProductKeys = "id";
let key2 : ProductKeys = "name";
let key3 : ProductKeys = "price";
let key4 : ProductKeys = "category";

// Create product object
const laptop : Product = {
    id: 101,
    name: "Laptop",
    price: 55000,
    category: "Electronics"
};

// Create displayProductProperty() function
function displayProductProperty(object : Product, key : ProductKeys): void {
    console.log("Product Property:", key);
    console.log("Value:", object[key]);
}

// Call the function
displayProductProperty(laptop, "name");
console.log();
displayProductProperty(laptop, "price");

//displayProductProperty(laptop, "brand");
