export {};

interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
}

// Create Partial utility type
type BookUpdate = Partial<Book>;

// Create original book object
const book1 : Book = {
    id: 1,
    title: "A Good Book",
    author: "Brian",
    price: 500,
};


// Create update object
const update : BookUpdate = {
    price : 600
};

const updatedBook : Book = {...book1, ...update};

// Display updated details
console.log(`Original Book Price: ${book1.price}`);
console.log(`Updated Book Price: ${updatedBook.price}`);
