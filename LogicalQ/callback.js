// function processnumber(num,callback){
//     let result = num * 2;
//     callback(result);
// }

// function multiple(value){ //callback
//     console.log(value);
// }
// processnumber(2,multiple);



// function printname(name,call){
//     console.log("hello miss " + name)
//     call()
// }
// function sayhello(){
//     console.log("you are good");
// }

// printname("nandani",sayhello);




// Pre ++a mean 1st increment
// let a = 2;
// let b = a++;

// console.log(a);
// console.log(b);
// console.log(Number ,'42');
// async function foo() {
//     console.log(1);
//     await Promise.resolve(console.log(2)
//     );
//     console.log(3); 
// }
// console.log(4);
// foo();
// console.log(5);
// var a = 20;
// function name() {
//     var b = 21;
//     console.log(b);
//     console.log(a);
    
// }
// name();
// var a = "nandu";
// a = "kaviti";
// var a = "jaya";
// console.log(a);
// let arr = [1,2,3,4,5];
// let revers = [];
// for (let i = arr.length-1; i >= 0; i--) {
//     revers += arr[i];
// }

// console.log(revers);


//Named Functions (Regular Functions)
// function greet() {
//     console.log("Hello, Nandani!");
// }
// greet(); 

//Anonymous Functions
// const sayHello = function() {
//     console.log("Hello, di!");
// };
// sayHello();


//Arrow Functions
// let greet = () => console.log("Hello, Kaviti");
// greet();

// const add = (a, b) => a + b;
// console.log(add(5, 3)); 

//Callback Functions
// function printname(name,call){
//     console.log("hello " + name)
//     call()
// }
// function sayhello(){
//     console.log("How are you");
// }

// printname("Everyone",sayhello);
  

// function printPrime(arr) {
//     let prime = [];
//     for (let i = 0; i < arr.length; i++) {
//         let count = 0;
//         for (let j = 0; j < arr.length; j++) {
//             if (arr[i]%j === 0) {
//                 count++;
//             }  
//         }
//         if (count === 2) {
//             prime.push(arr[i]);
//         }
//     }
//     return prime;
// }
// console.log(printPrime([1,2,3,4,5,6,7,8,9,10]));


// missing Number Write a function that finds the missing number from an array of consecutive numbers.
// function missingNumber(arr) {
//     // let m = arr.length-1;
//     let miss = [];
//     for (let i = 0; i < arr.length; i++) {
//         if(-(arr[i] - arr[i+1]) > 1) {
//             miss.push(arr[i]+1)
//         }
        
//     }
//     return miss;
// }
// console.log(missingNumber([1,3,4,6]));


//Write an arrow function to calculate the sum of all numbers in an array.
// const sum = (elm) => {
//  let num = 0;
//  for (let i = 0; i < elm.length; i++) {
//     num += elm[i];
    
//  }
// return num;
// }
// console.log(sum([5, 3,5,7,9,10])); 


// Write an anonymous function to reverse a string.

// let rev = function (str) {
//     let r = str.length-1;
//     let str1 = "";
//     while (r>=0) {
//         str1+=str[r];
//         r--;
//     }
//     return str1;
//     // return str.split("").reverse().join("");
// }
// console.log(rev("nandani"));

// let rev = function (str) {
//     return str.split("").reverse().join("");
// }
// console.log(rev("nandani"));
// function wordPair(words) {
// let res = {};
// for (let i = 0; i < words.length; i++) {
//     let count = 0;
//     for (let j = 0; j < words.length; j++) {
        
//         if (words[i] === words[j]) {
//             count++;
            
//         }
//         res[words[i]] = count;
//     } 
// }
// return res;
// }
// console.log(wordPair(["apple", "banana", "apple", "orange", "banana", "apple"])); 


//marge

// function marge(obj1,obj2) {
//     for(let key in obj2){
//         if(!(key in obj1)){
//            obj1[key] = obj2[key];
//         }
//     }
//     return obj1;
    
// }
// const obj1 = { a: 1, b: 2 };
// const obj2 = { b: 3, c: 4 };
// console.log(marge(obj1,obj2))

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
// const obj = Object.assign({},obj1,obj2);
const obj = {...obj1,...obj2};
console.log(obj);

// const obj1 = { a: 1, b: { x: 10, y: 20 } };
// const obj2 = { b: { y: 30, z: 40 }, c: 4 };

// const merged = structuredClone({ ...obj1, ...obj2 });
// console.log(merged); 

function greet(name) {
    return "Hello, " + name;
}
function processUser(name, callback) {
    return callback(name);
}
console.log(processUser("Nandani", greet)); 












