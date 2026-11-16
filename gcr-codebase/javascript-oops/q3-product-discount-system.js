// Q3: Product constructor function and shared prototype method
function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
    if (percent < 0 || percent > 100) throw new Error("Discount must be between 0 and 100.");
    const discountAmount = this.price * (percent / 100);
    return this.price - discountAmount;
};

const products = [
    new Product("Laptop", 50000),
    new Product("Headphones", 3000),
    new Product("Keyboard", 1500)
];
const discounts = [10, 20, 15];

products.forEach((product, index) => {
    console.log(`${product.name}: Original Rs. ${product.price}`);
    console.log(`After ${discounts[index]}% discount: Rs. ${product.applyDiscount(discounts[index]).toFixed(2)}`);
});


