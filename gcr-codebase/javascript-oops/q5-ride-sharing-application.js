// Q5: Ride-Sharing Application with inheritance and error handling
class User {
    constructor(name, rating) { this.name = name; this.rating = rating; }
    showUserDetails() { console.log(`User: ${this.name}, Rating: ${this.rating}`); }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
    showDriverDetails() {
        this.showUserDetails();
        console.log(`Vehicle: ${this.vehicle}, Number: ${this.vehicleNumber}`);
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }
    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Trip distance must be provided.");
        }
        if (typeof this.distance !== "number" || !Number.isFinite(this.distance)) {
            throw new Error("Trip distance must be a valid number.");
        }
        if (this.distance < 0) throw new Error("Trip distance cannot be negative.");
        const farePerKilometer = 12; // Assumed fare rate: Rs. 12 per km.
        return this.distance * farePerKilometer;
    }
}

const driver = new Driver("Ravi", 4.8, "Car", "UP85 AB 1234");
driver.showDriverDetails();

try {
    const trip = new Trip("Mathura", "Agra", 60);
    console.log(`Route: ${trip.fromLocation} to ${trip.toLocation}`);
    console.log("Trip fare: Rs.", trip.calculateFare());
} catch (error) { console.log("Unable to calculate fare:", error.message); }

try {
    const invalidTrip = new Trip("Mathura", "Agra", -10);
    console.log("Trip fare: Rs.", invalidTrip.calculateFare());
} catch (error) { console.log("Unable to calculate fare:", error.message); }

try {
    const missingTrip = new Trip("Mathura", "Agra");
    console.log("Trip fare: Rs.", missingTrip.calculateFare());
} catch (error) { console.log("Unable to calculate fare:", error.message); }
