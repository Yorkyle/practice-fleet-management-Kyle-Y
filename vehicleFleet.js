class Vehicle {

    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

    drive(distance) {
        return this.mileage += distance
    }

    getDetails() {
        return (`This ${this.year} ${this.make} ${this.model} is a ${this.type} with ${this.mileage} miles.`);
    }

}

let truck = new Vehicle("truck", "Toyota", "Tundra", "2006", mileage = 0);

truck.drive(190000);

let car = new Vehicle("car", "Lexus", "ES300", 2001, mileage = 0);

car.drive(300000);

let motorcycle = new Vehicle("motorcycle", "Harley", "Cruiser", 2025, mileage = 0);

motorcycle.drive(80);

console.log(truck);
console.log(car);
console.log(motorcycle);

console.log(truck.getDetails());
console.log(car.getDetails());
console.log(motorcycle.getDetails());


