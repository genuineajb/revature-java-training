export {};

interface Vehicle {
    id?: number;
    brand?: string;
    model?: string;
}

// Use Required
type RequiredVehicle = Required<Vehicle>;

// Use Readonly
type ReadOnlyVehicle = Readonly<RequiredVehicle>;

// Create vehicle object
const vehicle: ReadOnlyVehicle = {
    id: 101,
    brand: "Toyota",
    model: "Innova"
}

// Display vehicle details
console.log(`Vehicle ID: ${vehicle.id}`);
console.log(`Vehicle Brand: ${vehicle.brand}`);
console.log(`Vehicle Model: ${vehicle.model}`);

// Try modifying vehicle brand
//vehicle.brand = "Ferrari";
// Error: cannot assign to 'brand' because it's a read-only property
