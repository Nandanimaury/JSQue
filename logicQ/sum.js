// //sum all numbers
// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//   sum += i; 
// }

// console.log( sum);

// //sum of sum numbers
// let num = 0;
// for(let i =0; i<=100; i++){
//     if(i % 2 ===0){
//         num += i;
//     }
// }
// console.log(num);
// //

// function sumAll(arr) {
//     let sum = 0;
  
//     arr.sort((x, y) => {
//       return x - y;
//     });
  
//     for (let index = arr[1]; index >= arr[0]; index--) {
//       sum += index;
//     };
  
//     return sum
//   }
  
//   console.log(sumAll([4, 1]));
//   ////Calculate Sum of a Range

//   function sumInRange(M, N) {
//     let sum =0;
//    for(let i = M; i <= N ; i++){
//     sum += i;
//    }
//     return sum;
//  }
//  console.log(sumInRange(2,7));

//  ///
//  function smallestMulti(n) {
    
//   let multiple = 1;
    
//     for (let i = 1; i <= n; i++) {
//         multiple = (multiple,  i);
//     }
    
//     return multiple;
    
    
// }

// console.log(smallestMulti(10));
// console.log(smallestMulti(6));

// //Smallest Positive Integer

// function smallestMulti(n) {
//   // If n is even, return n itself
//   if (n % 2 === 0) return n;

//   // If n is odd, return the smallest even multiple of n
//   return n * 2;
// }

// // Test cases
// console.log(smallestMulti(5));  
// console.log(smallestMulti(6));  

// //sumOf odd number
// function sumOfOddNumbers(N) {
  
//   for(let i = 0; i < N.length; i++){
//      if(i % 2 !==0){
//         return N+i;
//      }
//   }
  
// }
// console.log(sumOfOddNumbers(20));
