// let a = "Kbvita ";
// console.log(Array.from(a));

// console.log(a.at(-5));
// console.log(a.slice(0, 5));
// console.log(a.trim());
// console.log(Array.of(a));
// console.log(a.repeat(3));
// try {
//     let text = "Error";
//     console.log(text.repeat(-1)); // Throws RangeError 
//   } catch (err) {
//     console.error(err.message); // Output: "Invalid count value"
//   }

///////////////
// let arr = [1,2,3,4];
// arr.push(5);
// arr.pop();
// console.log(arr.includes(4));
// let arr = [1,2,3,4];
// aaa = arr.toString();
// console.log(aaa ,typeof(aaa));
// console.log(arr.indexOf(1));
// console.log(arr.length);


// // let number = [1,2,3,4,5];
// // number.forEach(function (numbers){
// // console.log(numbers*2);
// // });
// // console.log(number);


// let array = ['nandu','Kaviti', 'Jaya'];
// array.forEach(name => {
//     console.log(name.toUpperCase());
// });
// let num = [1,2,3,4,5];
// num.forEach(function(value, index, arr){
//     arr[index] = value*2;
//     // console.log(num);
// });
// console.log(num);

// //Array.filter()
// //Definition: Creates a new array with all elements that pass a test.
// let a = [1,2,3,4,5,6]


// ////.some array
// let num1 = [1,6,3,4,5];
// console.log(num1.some(value => value > 6 ));


// //////Array.every   Definition: Checks if all elements pass a test.
// let arr = [2, 5, 6];
// console.log(arr.every(num => num % 2 !== 0)); // Output: true/
// let a = [1,2,3,4];
// let b = ['JAYA','Nandani'];
// let c = [true, false];
// let d = ["Kavita",78];
// let e = a.concat(b,c,d);
// console.log(typeof(e),e);


/// Array.reduce()
// Definition: Reduces an array to a single value by applying a function.
// let arr = [1, 2, 3];
// let sum = arr.reduce((total, num) => total + num, 0);
// console.log(sum); // Output: 6


//Array.flat()
//Definition: Flattens nested arrays into a single-level array.
// let arr = [1, [2, [3, 4]]];
// console.log(arr.flat(4)); // Output: [1, 2, 3, 4]



////Array.copyWithin()
/////Definition: Copies part of an array within the same array.
// let arr = [1, 2, 3, 4];
// arr.copyWithin(0, 3); // Copies element at index 2 to index 1
// console.log(arr); // Output: [1, 3, 4, 4]
// let arr1 = ["Nandu","Jaya","Kaviti","Aarti","Shivi"];
// arr1.copyWithin(3, 4, );
// console.log(arr1);



//Array.entries()
////Definition: Returns an iterator with key/value pairs for each array element.
// let arr = ['a', 'b','c','d'];
// for (let [index, value] of arr.entries()) {
//   console.log(index, value);
// }
// Output:
// 0 'a'
// 1 'b'


// let arr = [6, 2, 7,5];
// let found = arr.find(num => num > 6);
// console.log(found); // Output: 3

// let arr = [1, 2, 3];
// let result = arr.reduceRight((total, num) => total - num);
// console.log(result); // Output: 0 (3 - 2 - 1)

// let a = [1,2,34,5];
// let b = [5,6,7,8,9,0];
// a.push(b);

// let ac = ["Ram"];
// let ab = ["Siya"];
// let cd = ["Kaviti"] // let bc = ac.concat(ab);
// let c = ac.concat(ab, cd)
// let bc = [...ac, ...ab, ...cd]; // Sprade method
// console.log(c);
// console.log(bc);

// const obj = {1 : 'a',2 : 'b'};
// const obj1 = {3 : 'c',4 : 'f'};
// const obj2 = {5 : 'e',6 : 'f'};
// // const obj3 = {obj, obj1, obj2};
// // const obj3 = Object.assign({}, obj, obj1, obj2);
// const obj3 = {...obj, ...obj1, ...obj2};
// console.log(obj3);

// let colors = ["Red", "Green", "Blue"];
// colors.forEach((color) => console.log(color));

// let arr = ["name", "age", "city"];
// let obj = { key1: arr[0], key2: arr[1], key3: arr[2] };
// console.log(obj);

// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// console.log(matrix[1][2]); // 6


// ////// Object to Array
// let person = { name: "Alice", age: 25, city: "New York" };
// let entries = Object.entries(person);
// console.log(entries.flat()); // [["name", "Alice"], ["age", 25], ["city", "New York"]]

let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
matrix.forEach(row => {
    row.forEach(element => {
        console.log(element);
    });
});






