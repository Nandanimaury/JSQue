// let str = " hello i am Nandani"; //.split("").reverse()
// // let num = [...new Set(str)].join("");
// console.log(num);

// let str = " hello i am Nandani".split("").reverse();
// let result = "";
// for (let num of str) {
//     if (!result.includes(num)) {
//         result += num;
//     }
// }
// console.log(result);
function revers_Str(s) {
    // let n = s.split(" ").reverse()
   let m = s.split(" ")
 let str = '';
    for(let i = m.length-1; i >= 0; i--){
       str += m[i]+" " ;
    }
   return str;  
}
console.log( revers_Str("hello i am Nandani"));

