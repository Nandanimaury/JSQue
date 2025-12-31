// let i = 1;
//  while (i <= 5) {
//    console.log( );
//    i++;
// }
// console.log(10);

let [first, second] = [1, 2];
console.log(first);  // Output: 1
console.log(second); // Output: 2
//
let today = new Date();
console.log("Today's date is " + today);

//////////
// function stringPalChecker(str){
//     var reversed = str.split("").revers().join("");
//     return reversed === str;
// }
// // console.log(stringPalchecker("poop"));
// console.log(stringPalChecker("loop"));

//Alphabedical order
function stringAlphabeticalOrder(str){
    return str.split("").sort().join("");
}
console.log(stringAlphabeticalOrder("apple"));
console.log(stringAlphabeticalOrder("orange"));

///capitalizekarana each start word
function capitalizeKaro(str){
    var allwords = str.split(" ").map(function (word){
        return word.charAt(0).toUpperCase() + word.substring(1)
    })
    return allwords.join(" ");
}
console.log(capitalizeKaro("how are you"));

//surch reapet letter
function oncancel(str){
  var occurences = {};
  str.split("").forEach(function(elem){
    if(occurences.hasOwnProperty(elem) === false){
        occurences[elem] = 1;
    }
    else{
        occurences[elem]++;
    }
  })
  return occurences;
}
console.log(oncancel('javascript'));

///add in 1st elementsecond and again add 2nd elem
var arr = [1,2,3,4,5,6,7,8,9];
var sum = 0;
arr.forEach(function (elem){
    sum = sum + elem;
}) 
console.log(sum);
/////
var arr = [
    {name:"Harsh", gende: "male"},
    {name:"Harshita", gende: "fmale"},
    {name:"Haha", gende: "nonspecifiec"},
    {name:"Himanshi", gende: "fmale"},
    
]
//sabse pahle total non-male count lo
var count = 0;
arr.forEach(function(arr){
    if(arr.gender !== "male") count++;
})

// ek non-male ko hataane kecode 1
for (var i = 1; i <= count; i++){
for(var j = 0; j < arr.length; j++) {
    if(arr[j].gender !== "male"){
        arr.splice(j, 1);
    }
}
}
console.log(arr);

//ye male gender ke liye
var newarr = arr.filter(function(arr){
    return arr.gender === "male";
})
arr = newarr;

// string() number() boolean()
 let nam = 34;
 console.log(typeof nam);
 let Newtype = String(num);
 console.log(Newtype);
 //
 let txt = "We are \"Vikings\"";
alert(txt);
//srting ko jodane ka tareeka, + operator main con (str + "" + str2); 
let str = "ram";
let str2 = "suryavansi";
let str3 = str.concat(str2);
console.log(str3);
//sub string mean ea part nikalana
let str1 = "my name ia nandani maurya and i am from UP";
let substring = str1.substring('8 , 21') 
console.log(substring);
