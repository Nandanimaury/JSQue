// let char = "Rinki".toLowerCase();
// let str = {};
// for (const num of char) {
//     str[num] = (str[num] || 0) + 1;   
// }
// console.log(str);

// let ch = "i am String".toLowerCase();
// let st = "i";
// let c = 0;
// for (const n of ch) {
//       if (n === st) {
//         c++;
        
//       }
// }
// console.log(` ${st} = ${c}`);

// function frequeancy(a) {
    
//     for (let i = 0; i < a.length; i++) {
//         let c = 1 ;
//         for (let j = 0; j < a.length; j++) {
//             if (a[i] === a[j]) {
//                 a[j] = "";
//                 c++;
//             }
//         }

       
//         console.log(`${a[i]} = ${c}`);
        
//     }
// }
// console.log(frequeancy([1,2,3,4,5,6,2,3,1,2]));

let arr = [1,2,3];
let r = "";
for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j <= i; j++) {
        r += arr[i]
    }
  r += '\n'
}
  console.log(r);