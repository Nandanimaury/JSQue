
// function findMax_arr(a,b) {
//     let arr = a.concat(b).sort((a ,b)=>a-b);
//     let arr1 = arr[arr.length-1];
//     return arr1;
    
// }
// console.log(findMax_arr([5] , [12,23,45,42]));

// let arr = [1,2,3,7,8];
// let arr2 = [8,76,4,3,2];
// let arr1 = arr.concat(arr2);
// // console.log(arr1);
// let arr3 = arr1.sort((a ,b)=>a-b);
// // let arr3 = Math.max(...arr1);
// let a =arr3[arr3.length-1] ;
// console.log(a);

// function findMax_arr(a,b) {
// //  let arr = a.concate(b)
//    for (let i = 0; i < a.length; i++) {
//     for (let j = 0; j < b.length; j++) {
//        if (a[i] > a[j+1]) {
//         return a[i];   
//        }
//     }
//    }    
// }
// console.log(findMax_arr([5] , [12,23,45,42]));

// let b = [4,5,6,8,9];
// let a = [9,8,76,5,4,3];
// let arr = b.concat(a);
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length; j++) {
//        if (arr[i]>=arr[j]) {
//          result += arrr[i]
//        }   
//     } 
// }
 
function max_min(arr) {
    // arr.sort((a,b) => a-b);
    // let min = arr[0];
    // let max = arr[arr.length-1];
    // return [min,max];

    let  a = Math.min(...arr);
    let b = Math.max(...arr);
    return (`${a}, ${b}`)
    
}
console.log(max_min([2,4,5,-2,5,7]));




