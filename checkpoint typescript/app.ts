// let username: string = "Michel Jackson";

// console.log(username);

// let hobbies: Array<string | number | boolean> = ["reading", "sleeping", 2026, true, "coding"]

// let info: [string, number, boolean] = ["Tunisia", 2026, true]

// console.log(hobbies[1]);

// interfaces

// interface Student {
//     fullname: string,
//     age: number,
//     isGraduated: boolean
// }

// // let student1: Student = {
// //     fullname: "Michel Jackson",
// //     age: 30,
// //     isGraduated: false
// }

// const greating = (person: Student): void => {
//     console.log(`Hello ${person.fullname}, you are ${person.age} years old and your graduation status is ${person.isGraduated}`)
// }

// greating(student1)

// let hobbies: Array<string | number | boolean> = ["reading", "sleeping", 2026, true, "coding"]

// let info: [string, number, boolean] = ["Tunisia", 2026, true]

// console.log(hobbies[1]);

// interfaces

// interface Student {
//   fullname: string;
//   age: number;
//   isGraduated: boolean;
// }

// let student1: Student = {
//   fullname: "Michel Jackson",
//   age: 30,
//   isGraduated: false,
// };

// const greating = (person: Student): void => {
//   console.log(
//     `Hello ${person.fullname}, you are ${person.age} years old and your graduation status is ${person.isGraduated}`,
//   );
// };

// greating(student1);

// interface Animal {
//   name: string;
//   age: number;
//   makeSound: () => void;
// }

// class Dog implements Animal {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   makeSound() {
//     console.log("Woof!");
//   }
// }

// let myDog = new Dog("Max", 4);

// console.log(myDog.name, myDog.age, myDog.makeSound());

interface Vehicle {
  make: string;
  model: string;
  year: number;
  Start: () => void;
}

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  Start() {
    console.log(`${this.make} ${this.model} Engine started!`);
  }
}

let mycar = new Car("toyota" , "yaris" , 2018 );

console.log(mycar.Start());