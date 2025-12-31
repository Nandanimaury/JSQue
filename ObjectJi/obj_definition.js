// // templet literal using
const person = {
    firstName:'Kaviti',
    leatName : 'Julaniya',
    age : '21',
    course : 'BCA'
};
console.log(person.firstName);
console.log(person['age']);
delete person.age;
console.log(delete person["age"]);

// //
let x = 'firstName';
let y = 'course';
console.log(person[x] + " "+ 'is completed'+" " + person[y] +" "+ 'This year');
// //Adding
person.hobby = "Study";
console.log(person);



// // Using new obj()
const student = new Object({
    firstName : 'Khushi Ji',
    lastName : 'Duby Ji',
    age : '21',
    knowledge : 'HighLevel'

});
 console.log(student['knowledge']);
 
// // creat objec method 
const person1 = {
  firstName: "John",
  lastName: "Doe"
};
console.log(person1);

// // Create new Object
const man = Object.create(person1);
man.firstName = "Peter";
console.log(man);

// fromEntries() method
const fruits = [
["apples", 300],
["pears", 900],
["bananas", 500]
];
console.log(fruits);

const myObj = Object.fromEntries(fruits);
console.log(myObj);

// object assigan // Create Target Object
const person2 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};
console.log(person2);
// // Create Source Object
const person3 = {firstName: "Anne",lastName: "Smith"};
// // Assign Source to Target
console.log(Object.assign(person2, person3));

// // nested obj
// myObj = {
//   name:"John",
//   age:30,
//   myCars: {
//     car1:"Ford",
//     car2:"BMW",
//     car3:"Fiat"
//   }
// }
// console.log(myObj.myCars.car2);
// console.log(myObj.myCars["car2"]);
//  console.log(myObj["myCars"]["car2"]);
// let p1 = "myCars";
// let p2 = "car2";
// console.log( myObj[p1][p2]);

// //Method
const person4 = {
  firstName: "Priya",
  lastName: "tanwar",
  id: 5566,
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};
console.log(person4.fullName());
name = person4.fullName();
person4.name = function () {
  return this.firstName + " " + this.lastName;
};
 
person4.name = function () {
  return (this.firstName + " " + this.lastName).toUpperCase();
};

const persona = {
  name: "Rinki",
  age: 13,
  city: "MP"
};
let tex = persona;
console.log(tex);
let t = "";
for (let x in persona) {
  t += persona[x] + " ";
};
console.log(t);

const myArray = Object.values(persona);
let te = myArray.toString();
let text = JSON.stringify(persona);
console.log(text);

let obj = {
    item: "pen",
    price: 10,
 
 };
 let output = `the cost of ${obj.item} is ${obj.price} rupee`;
 console.log(output);
 console.log("the cost of",obj.item,"is", obj.price, "rupees");

// let student = {
//   name: "Ram",
//   age: 20,
//   cgpa:7.5,
//   isPass:true,
// };
// for (let key in student) {
//     console.log("key=" , key, "value=", student[key]);
// } 


 

