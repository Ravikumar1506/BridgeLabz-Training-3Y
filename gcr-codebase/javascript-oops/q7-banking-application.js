// Q7: Banking Application with private field #balance
class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (initialBalance < 0) throw new Error("Initial balance cannot be negative.");
        this.#balance = initialBalance;
    }
    deposit(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Deposit amount must be a positive number.");
        }
        this.#balance += amount;
        console.log(`Deposited Rs. ${amount}`);
    }
    withdraw(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Withdrawal amount must be a positive number.");
        }
        if (amount > this.#balance) throw new Error("Insufficient balance. Withdrawal denied.");
        this.#balance -= amount;
        console.log(`Withdrawn Rs. ${amount}`);
    }
    getBalance() { return this.#balance; }
}

const account = new BankAccount(2000);
account.deposit(1000);
console.log("Current balance: Rs.", account.getBalance());

try {
    account.withdraw(500);
    console.log("Current balance: Rs.", account.getBalance());
} catch (error) { console.log("Transaction failed:", error.message); }

try {
    account.withdraw(5000);
} catch (error) { console.log("Transaction failed:", error.message); }

console.log("Final balance: Rs.", account.getBalance());

