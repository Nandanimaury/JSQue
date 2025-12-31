// function PrintFibonacciSeriesuptoNTerms(num) { 
//     let a = 0;
//     let b= 1;
//     let fib = 0; 
//     for (let i = 1; i < num; i++) {
//         fib = a+b;
//         a = b;
//         b = fib;
//     } 
//     return fib;
// }

// console.log(PrintFibonacciSeriesuptoNTerms(3));
// function FirstReverse(str) { 
//     let str1 = str.split("").reverse().join(""); 
//       // code goes here  
//       return str1; 
    
//     }
       
//     // keep this function call here 
//     console.log(FirstReverse('My Name Is Nandani'));
function FindIntersection(split2) { 
    // let str = [];
    let common = split2.filter(num => set1.has(num));
console.log(common);

    // let count = 0;
    // for(let i = 0; i < strArr.length; i++){
    //     count++;
    //   if(count === 2){
    //     str.push(count);
    //   }
    
    //  // code goes here  
    // return str; 
//   }
  console.log(FindIntersection(["1, 3, 4, 7, 13", "1, 2, 4, 13, 15"]));
}