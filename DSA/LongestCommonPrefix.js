// function LongestCommonPrefixe(strs) {
//  strs.sort(); 
//  let first = strs[0]; 
//  let last = strs[strs.length - 1];
//  let minLength = Math.min(first.length, last. length); 
//  let i = 0; 
//  while (i < minLength && first[i] === last[i]) {
//   i++; 
//   } 
//  return first.substring(0, i); 
// }
// console.log(LongestCommonPrefixe(["flower","flow","flight"]));
// console.log(LongestCommonPrefixe(["a"]));
// console.log(LongestCommonPrefixe([""]));
// console.log(LongestCommonPrefixe(["",""]));

// let a = 5;
// // let b = 1;
// let c= 0;
// while (b <= a) {
//     c = b*2;
//     b++;
// }
// console.log(c);

function LastLength(s) {
    let a = s.split(' ')
    let b = a[a.length-1]; 
    
    console.log(b);
    

    
}
console.log(LastLength("Hello World"));



