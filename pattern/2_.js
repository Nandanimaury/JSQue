// let n = 5;
// let i = 1;
// let row = "";
// while (n > i) {
//    row += "O"
//     i++;
//     console.log(row)
// }

    // let n = 5;
    // let row = "";
    // for (let i = 0; i < n; i++) {
    //     row += ' * ';
    //     console.log(row);
    // }

    // let m = 5;
    // for (let i = 0; i <= m; i++) {
    //     let row = " ";
    //     // let s = " ";
    //     for (let j = m-i; j <= i; j++) {
    //         row += "0 "  
    //     }
    //     console.log(row);
    // }

    // let n = 5;
// for (let i = n; i >= 1; i--) {    
//   let s = '';
//   for (let j = 1; j <= i; j++) { 
//     s += j + ' ';
//   }
//   console.log(s);
// }
// 1 2 3 4 5 
// 1 2 3 4 
// 1 2 3 
// 1 2 
// 1

let n = 5;
for (let i = 1; i <= n; i++) {
  let r = '';
  for (let s = 1; s <= n - i; s++) { 
    r += ' '; 
  }
  for (let j = 1; j <= i; j++) {
    r += j;
  }
  console.log(r);
}
//     1
//    12
//   123
//  1234
// 12345
     

    // let a = [1,2,9,9];
    // let b = 2;
    // let add = " ";
    // add = (a.join(''))
    // let num  = Number(add)
    // console.log((num+b));
    // function addCarry(p) {
    //     let a = [1,2,9,9];
    // let b = 2;
    // let add = " ";
    // add = (a.join(''))
    // let num  = Number(add)
    // console.log((num+b));

        
    // }
    
    
        // console.log(add);

    // let arr = [1,2,9,9];
    // let k = 803;
    // let index = arr.length-1;
    // let s =0;
    // for (let i = 0; i < index ; i++) {
    //     console.log(index);
    //     for (let j = 0; j < k; j++) {
    //         let l = Math.floor( k / 10);
    //         s = index + l; 
    //     }
    //     // console.log(s);
    // }
    // output [2,1,0,1]

    // let arr = [1,2,3,4];
    // let k = 6;
    // let s = 0;
    // for (let i = 0; i < arr.length-1; i++) {
    //     for (let j = 0; i >= j; j++) {
    //         if (arr[i] + arr[j] == k) {
            
    //         console.log(i,j);
             
    //     }else if (arr[i]+arr[j] > k) {
    //         j--;
            
    //     }else{
    //         i++;
    //     }
            
    //     }
    // }

