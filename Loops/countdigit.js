let n = 53456;
let count = 0;

while (n > 0) {
    n = (n / 10) | 0; 
    count++;
}
console.log(count);

// let c= 0;
//   let n = 2345;
//   if(n===0)count = 1;
//   while (n>0){
//       n=Math.floor(n/10)
//       c++
//   }
//   console.log(c)
