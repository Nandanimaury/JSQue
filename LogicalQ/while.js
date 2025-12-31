//NUMBER print
// let i = 1;
// while(i<=50){
//     console.log(i);
//     i++;
// }

///Evennumber
// let j = 1;
// while(j <= 50){
//     if(j % 2 == 0){
//      console.log(j);
     
//     }
//     j++;
// }
//Odd number
// let k = 1;
// while (k <= 50) {
//     if (k % 2 !== 0) {
//      console.log(k);
     
//     }
//     k++;
// }
////su

//count even and odd
// let arr = [10, 21, 30, 43, 50, 61, 70];
// let evenC = 0;
// let oddC = 0;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//         evenC++
        
//     }
//     else{
//         oddC++
//     }
// }
// console.log("Even =",evenC, "Odd =", oddC);

//shift array elements to the right by one position

// let arr = [1, 2, 3, 4, 5];
// let last = arr[arr.length-1];
// for (let i = arr.length-1; i > 0; i--) {
    
//     arr[i] = arr[i-1];
    
// }
// arr[0] = last;

// console.log(arr);

// find common 
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [3, 4, 5, 6, 7];
// for (let i = 0; i < arr1.length; i++) {
//     for (let j = 0; j < arr2.length; j++) {
//         if (arr1[i] === arr2[j]) {
//             console.log(arr1[i]);
            
//         }
        
        
//     }
    
// }

// last num in first index 
//  let arr = [1,2,3,4];
//  let last = arr[arr.length-1];
//  for (let i = arr.length-1; i > 0; i--) {
//     arr[i] = arr[i-1]
    
//  }
//  arr[0] = last;
//  console.log(arr);


/// missing num
// let arr = [1,2,4,6,8];
// for (let i = 0; i < arr.length-1; i++) {
//     if (arr[i+1] - arr[i] !== 1 ){
//         console.log(arr[i]+1);
        
//     }
    
// }          

// is sorted.
// let arr = [1,2,3,4,5];
// let isSorted = true;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < arr[i-1]) {
//         isSorted = false;
//         break;
        
//     }
    
// }
// console.log(isSorted);


//// duplicate
// let arr = [4, 5, 6, 7, 5, 4, 8];
// let reapiting = null;
// for (let i = 0; i < arr.length; i++) {
//     let count = 0;
//     for (let j = 0; j < arr.length; j++) {
//         if (arr[i]===arr[j]) {
//             count++;
            
//         }
        
//     }
//     if (count === 1) {
//         reapiting = arr[i];
//         break;
        
//     }
    
// }
// console.log(reapiting);


 //pattern number
//  let n = 5;
//  for (let i = 0; i <= n; i++) {
//     let str = " ";
//     for (let j = 1; j <= i; j++) {
//         str += j + " ";
        
//     }
//     console.log(str);
    
//  }
// let arr = [10, 20,5,8,2];
// let max = -1;
// let secondMax = -1;
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i] > max){
//         secondMax = max;
//         max = arr[i]
//     }
    
// }
// console.log(secondMax);

// let num = 1210121;
// // let number = num;
// let sum = 0;
// while (num > 0) {
//     let digit = num % 10;
//     sum = sum * 10 + digit;
//     num = Math.floor(num/10);
// }
// // console.log();

// if (num === sum) {
//     console.log('num ='," is poly");
    
// }
// else{
//     console.log("num =" ,'not poly');
    
// }
 



