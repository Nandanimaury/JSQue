// function missingArray(arr) {
//     let mis = [];
//     for (let i = 0; i < arr.length; i++) {
//         for(let j = 0; j< arr.length; j++){
//             if (arr[i] === i) {
//                 mis = arr[i]
//                 // console.log(arr[j]);   
//             }
//             // if (arr[i] !== i) {
//             //     mis.push(i)
//             // }
//             // console.log(arr[i]);
//         }
//     }
//     return mis ;
// }
// console.log(missingArray([1,2,4,5,7,6]));


function missArr(s) {
let mis = [];
// let n = s.length-1;
for (let i = 0; i < s.length-1; i++) {
   if (s[i+1] - s[i] != 1) {   
       mis.push( s[i]+1);
   }
    
}
    return mis.sort((a,b)=>a-b);
}
console.log(missArr([1,2,3,4,6,8,9,11]));
