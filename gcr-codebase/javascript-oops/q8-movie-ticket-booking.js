// Q8: Movie Ticket Booking with inheritance and prototype chain
class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

MovieTicket.prototype.printTicket = function () {
    console.log("------ Movie Ticket ------");
    console.log(`Movie: ${this.movieName}`);
    console.log(`Seat: ${this.seatNo}`);
    console.log(`Ticket Price: Rs. ${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }
    getTotalAmount() { return this.price + this.convenienceFee; }
}

const onlineTicket = new OnlineTicket("Avengers", "A12", 250, 30);
onlineTicket.printTicket(); // Inherited from MovieTicket.prototype.
console.log(`Convenience Fee: Rs. ${onlineTicket.convenienceFee}`);
console.log(`Total Amount: Rs. ${onlineTicket.getTotalAmount()}`);
console.log("Prototype chain works:",
    onlineTicket instanceof OnlineTicket && onlineTicket instanceof MovieTicket);
