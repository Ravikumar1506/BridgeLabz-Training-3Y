// Q2: Online Food Ordering using map(), reduce(), and try-catch
const menuItems = [
    { name: "Burger", price: 120 }, { name: "Pizza", price: 250 },
    { name: "Pasta", price: 180 }, { name: "Sandwich", price: 90 }
];

function calculateBill(orderItems) {
    const priceList = orderItems.map(orderedName => {
        const item = menuItems.find(menuItem =>
            menuItem.name.toLowerCase() === orderedName.toLowerCase()
        );
        if (!item) throw new Error(`"${orderedName}" is not available on the menu.`);
        return item.price;
    });
    return priceList.reduce((total, price) => total + price, 0);
}

try {
    const order = ["Burger", "Pizza", "Pasta"];
    console.log("Order:", order.join(", "));
    console.log("Total bill: Rs.", calculateBill(order));
} catch (error) {
    console.log("Unable to process order:", error.message);
}

try {
    console.log("Total bill: Rs.", calculateBill(["Burger", "Sushi"]));
} catch (error) {
    console.log("Unable to process order:", error.message);
}
