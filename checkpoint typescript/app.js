"use strict";
// let username: string = "Michel Jackson";
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Start() {
        console.log(`${this.make} ${this.model} Engine started!`);
    }
}
let mycar = new Car("toyota", "yaris", 2018);
console.log(mycar.Start());
