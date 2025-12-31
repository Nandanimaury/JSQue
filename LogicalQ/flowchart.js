
//greet
let A = "Hello";
let B = "Nandani"
C = A + B;
console.log(C);
//
let input = 20;  // Assign  input value to 'n'
let i = 1;
let sum = 0;
while (i <= input) {
    sum += i;  // Adding i to the sum
    i++;
}

console.log("Sum is:", sum); 
//Multidimensional array,array inside array
let book = ["Hindi" ,"English","Math","Bio",];
let bookWithpages =[
    ["Marathi","200"],
    ["sanskrit","300"],
    ["Naithik","400"],
];
let multi = bookWithpages[0][0];
console.log(multi);
//
let books = ["Hindi" ,"English","Math","Bio",];
let bookslength = books.length;
for(i=0; i < bookslength; i++) {
    console.log(`Element ${i} is ${books[i]} \n`);
}