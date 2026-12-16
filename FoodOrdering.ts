
interface FoodItem {
    foodName: string;
    price: number;
    quantity: number;
}

let foodItems: FoodItem[] = [
    { foodName: "Pizza", price: 200, quantity: 2 },
    { foodName: "Burger", price: 100, quantity: 3 },
    { foodName: "Sandwich", price: 80, quantity: 2 },
    { foodName: "French Fries", price: 60, quantity: 1 },
    { foodName: "Pasta", price: 150, quantity: 2 }
];

let totalBill: number = 0;

console.log("ONLINE FOOD ORDERING APPLICATION");
console.log("--------------------------------");

for (let item of foodItems) {
    let totalCost = item.price * item.quantity;

    console.log("Food Name: " + item.foodName);
    console.log("Price: Rs." + item.price);
    console.log("Quantity: " + item.quantity);
    console.log("Total Cost: Rs." + totalCost);
    console.log("--------------------------------");

    totalBill = totalBill + totalCost;
}

console.log("Final Bill: Rs." + totalBill);
