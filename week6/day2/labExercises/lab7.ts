export {};

interface LibraryItem {
    id: number;
    title: string;
    author: string;
    copies: number;
    isbn?: string;
}

// Derived types: NewItem, ItemUpdate, ItemSummary, CatalogRecord
type NewItem = Omit<LibraryItem, "id">;
type ItemUpdate = Partial<LibraryItem>;
type ItemSummary = Pick<LibraryItem, "title"|"author">;
type CatalogRecord = Readonly<Required<LibraryItem>>;

// Loan tuple type
type Loan = [itemId: number, borrower: string, days: number];

const inventory: LibraryItem[] = [];
let nextId = 1;

// addItem(), updateItem(), getField()
function addItem(item: NewItem) : LibraryItem {
    const createdItem : LibraryItem = { id: nextId++, ...item};
    inventory.push(createdItem);
    return createdItem;
}

function updateItem(id: number, changes : ItemUpdate) : LibraryItem | undefined {
    const itemIdx = inventory.findIndex((i) => i.id === id);
    if (itemIdx === -1) {
        return undefined;
    }
    inventory[itemIdx] = {...inventory[itemIdx], ...changes};
    return inventory[itemIdx];
}

function getField<K extends keyof LibraryItem>(item: LibraryItem, key: K) : LibraryItem[K] {
    return item[key];
}

function toSummary(item: LibraryItem): ItemSummary {
    return { title: item.title, author: item.author };
}

function toCatalogRecord(item: LibraryItem): CatalogRecord {
    return { ...item, isbn: item.isbn ?? "N/A" };
}


// Add items and print inventory
addItem({ title: "Clean Code", author: "Robert C. Martin", copies: 3, isbn: "9780132350884"});
addItem({ title: "Refactoring", author: "Martin Fowler", copies: 2});

console.log("Inventory:");
for (const item of inventory) {
    const summary = toSummary(item);
    console.log(`${item.id}. ${summary.title} by ${summary.author} (${getField(item, "copies")} copies)`);
}

// Update copies
const updated = updateItem(2, { copies: 5 });
console.log();
console.log(`Updated copies of "${updated?.title}": ${updated?.copies}`);


// Print loans
const loans: Loan[] = [
    [1, "Amit", 14],
    [2, "Priya", 7],
];
console.log();
console.log("Loans:");
for (const [itemId, borrower, days] of loans) {
    const title = inventory.find((i) => i.id === itemId)?.title;
    console.log(`${borrower} borrowed "${title}" for ${days} days`);
}


// Print a read-only catalog record
const record = toCatalogRecord(inventory[1]);
console.log();
console.log(`Catalog Record: ${record.id} | ${record.title} | ISBN: ${record.isbn}`);
// record.copies = 10;
// Error: Cannot assign to 'copies' because it is a read-only property.
