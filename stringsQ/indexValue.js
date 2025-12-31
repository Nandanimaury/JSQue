//Input: 
const arr = [9, 8, 7, 4, 4, 2, 1, 1,9, 8]
let  x = 1;

let newArr = [... new Set(arr)].sort() ;
for(let i = 1 ; i<newArr.length-1; i++ ){
    console.log( newArr[i] +" "+ i )

}