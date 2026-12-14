export {};

// --------------  PART A: NUMERIC ENUMS -------------

// Task 1: Default numbering
enum Direction {
    Up,
    Down,
    Left,
    Right
}

console.log(Direction.Up);
console.log(Direction.Down);
console.log(Direction.Left);
console.log(Direction.Right);


// Task 2: Setting your own numbers
enum Priority {
    Low = 1,
    Medium,
    High
}

enum HTTPStatus {
    OK = 200,
    NotFound = 404,
    ServerError = 500
}

console.log(Priority.Low);
console.log(Priority.Medium);
console.log(Priority.High);
console.log(HTTPStatus.NotFound);


// Task 3: Reverse mapping
console.log(Direction[2]);
const storedValue = 3;
console.log("Saved value", storedValue, "means:", Priority[storedValue]);


// Task 4: Using a numeric enum in a function
function isUrgent(priority : Priority) : boolean {
    return (priority >= Priority.High);
}
console.log(isUrgent(Priority.Low));
console.log(isUrgent(Priority.High));
//console.log(isUrgent("High"));   --> Argument of type '"High"' is not assignable to parameter of type 'Priority'.



// --------------  PART B: STRING ENUMS -------------

// Task 5: A string enum
enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}
let status : OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped;
console.log(status);
//status = "SHIPPED";  -->  error TS2322: Type '"SHIPPED"' is not assignable to type 'OrderStatus'.


// Task 6: A switch over a string enum
function getMessage(s: OrderStatus) : string {
    switch (s) {
        case OrderStatus.Pending: return "Your order is being prepared";
        case OrderStatus.Shipped: return "Your order is on the way";
        case OrderStatus.Delivered: return "Your order has arrived";
    }
}
console.log(getMessage(OrderStatus.Shipped));


// Task 7: Listing the values
console.log(Object.values(OrderStatus));
console.log(Object.keys(Direction));
console.log(Object.keys(Direction).filter((key) => Number.isNaN(Number(key))));


// Task 8: Checking a plain string
function toOrderStatus(input: string) : OrderStatus | undefined {
    switch (input) {
        case "PENDING": return OrderStatus.Pending;
        case "SHIPPED": return OrderStatus.Shipped;
        case "DELIVERED": return OrderStatus.Delivered;
        default: return undefined;
    }
}
console.log(toOrderStatus("DELIVERED"));
console.log(toOrderStatus("LOST"));
