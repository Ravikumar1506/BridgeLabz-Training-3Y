// Q4: Employee inheritance and runtime polymorphism
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    work() {
        console.log(`${this.name} is doing general work in ${this.department}.`);
    }
}

class Manager extends Employee {
    work() { // Override the inherited work() method.
        console.log(`${this.name} is managing the ${this.department} team.`);
    }
}

const employees = [
    new Employee("Aman", "Development"),
    new Manager("Ravi", "Sales")
];

// Same method call, different behavior depending on the actual object.
employees.forEach(employee => employee.work());
