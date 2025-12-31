// let arr = [1, true, "hello", [], {}, undefined, function(){}] 
// console.log(typeof arr);

const { forIn } = require("lodash");
const { useCallback } = require("react");




// let arr1 = [function(){}, new Object(), [], {}, NaN, Infinity, undefined, null, 0] 

// let day;
// switch (new Date().getDay()) {
//   case 0:
//     day = "Sunday";
//     break;
//   case 1:
//     day = "Monday";
//     break;
//   case 2:
//      day = "Tuesday";
//     break;
//   case 3:
//     day = "Wednesday";
//     break;
//   case 4:
//     day = "Thursday";
//     break;
//   case 5:
//     day = "Friday";
//     break;
//   case 6:
//     day = "Saturday";
// }
// console.log(day);

// const action = "say_Hello";
// switch (action) {
//     // case "say_Hello":{
//     //     const message= "Hello";
//     //     console.log(message);
//     //     break;
//     // }
//     case "say_Hii":{
//         const message= "Hii";
//         console.log(message);
//         break;
//     }
        
//     default:{
//      console.log("Empety");
     
//     }
        
// }


// switch (Animal) {
//   case "Cow":
//   case "Giraffe":
//   case "Dog":
//   case "Pig":
//     console.log("This animal is not extinct.");
//     break;
//   case "Dinosaur":
//   default:
//     console.log("This animal is extinct.");
// }
// console.log(false==false);


// switch (new Date().getDay()) {
//   case 3:
//   case 5:
//    text= "Soon it is Weekend";
//     break;
//   case 1:
//   case 6:
//     text = "It is Weekend";
//     break;
//   default:
//     text = "Looking forward to the Weekend";
// }
// console.log(text);
// const fruit = ['apple','banana','orange']
// for (const k in fruit) {
//    console.log(k);
// }

// let language = "JavaScript";

// let text = "";
// for (let x of language) {
// text += x;
// }
// console.log(text);

// const fruits = ['Apple', 'Banana', 'Orange'];
// for (x of fruits) {
//   console.log(x);
// }
// for (let i = 1; i <= 10; i++) {
//   for (let j = 1; j <= 10; j++) {
//     console.log( ` ${i} x ${j} = ${j*i}`);
    
//   }
  
// }

// let a= 100;
// let b= 5;
// if (a > b) {
//       console.log(a*b-b)  
//     }
//     else{
//         console.log(b*a-a)
//     }
// let i = 3;
// do {
//     console.log(i);
//     i++;
// } while (i < 6);

// const book = {title: "1984", author: "George Orwell", year: 1949};
// for (let key in book) {
//     console.log(`${key}: ${book[key]}`);
// }

// let greeting = "Hello";
// for (let char of greeting) {
//     console.log(char);
// }
// function greet(name) {
//   console.log("Hello" + name + "!");
  
  
// }
// greet(" Rinki ");
// function add(a,b) {
//   return a+b; 
// }
// Returning a function:
// function multiplur(factor) {
//   return function (num){
//     return num*factor;
//   };
  
// }
// let fact = multiplur(2);
// console.log(fact(3));

// Callback
// function greet(name) {
//   console.log("Hello " + name);
// }

// function processUserInput(callback) {
//   let name = "Nandani";
//   callback(name); // invoking passed function
// }

// processUserInput(greet); 
// // Output: Hello Nandani
// const something = require('some-module');
// const myFile = require('myFile.js');
let s = "";
if (s) {
   console.log("This won't print");  // Empty string is falsy
} else {
   console.log("This will print");  // Empty string is coerced to false
}










