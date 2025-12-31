// function PerfectNumber(n) {
//     let i =1;
//     let r = 0;
//     while (n >= i) {
//        r = i**i;
//        if (r<=n) {
//         console.log(r);  
//     }
//     i++;
//     }
    
// }
// console.log(PerfectNumber(30))
let m = 6;
for (let i = 1; i <= m; i++) {
    let row = " ";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row); 
}
let n= 5;
for (let i = n; i >= 1; i--) {
    let row = " ";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row); 
}